# app.py
from flask import Flask, jsonify, request, session, send_file
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import mysql.connector
from dotenv import load_dotenv
import os
import re
from datetime import datetime, timezone, timedelta
from io import BytesIO

load_dotenv()

app = Flask(__name__)

# Cookie settings for cross-site requests from Vite dev server
app.config.update(
    SESSION_COOKIE_SAMESITE="Lax",   # allow cross-site XHR
    SESSION_COOKIE_SECURE=False,      # True for HTTPS; False is fine for localhost http
    SESSION_COOKIE_HTTPONLY=True,
)

# CORS for Vite dev server; includes cookies
CORS(
    app,
    supports_credentials=True,
    resources={r"/*": {"origins": ["http://127.0.0.1:5173", "http://localhost:5173"]}},
    methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

bcrypt = Bcrypt(app)
app.secret_key = os.getenv("SECRET_KEY", "dev_secret_key_123")
app.permanent_session_lifetime = timedelta(hours=1)

# ---- Database connection (single instance) ----
db = mysql.connector.connect(
    host="localhost",
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASS"),
    database="CYBERCAMPUS",
)
cursor = db.cursor(dictionary=True)


# ---- Helpers ----
def valid_password(password: str) -> bool:
    if not password or len(password) < 8:
        return False
    if not re.search(r"[A-Z]", password):
        return False
    if not re.search(r"[a-z]", password):
        return False
    if not re.search(r"[0-9]", password):
        return False
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        return False
    return True


def get_user_by_email(email: str):
    cursor.execute("SELECT * FROM STUDENT_INSTITUTIONS WHERE email=%s", (email,))
    return cursor.fetchone()


def user_public_fields(row: dict) -> dict:
    if not row:
        return {}
    # Safe .get() usage with defaults
    return {
        "id": row.get("student_id"),
        "name": row.get("name"),
        "email": row.get("email"),
        # Optional columns if present in your schema:
        "photoUrl": row.get("photo_url"),
        "notificationsEnabled": row.get("notifications_enabled", False),
    }


def column_exists(table: str, column: str) -> bool:
    cursor.execute(
        """
        SELECT 1
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE()
          AND TABLE_NAME = %s
          AND COLUMN_NAME = %s
        """,
        (table, column),
    )
    return cursor.fetchone() is not None


# ---- Session guard (5 min inactivity timeout) ----
@app.before_request
def check_session():
    allowed_paths = {
        "/api/health",
        "/api/auth/signin",
        "/api/auth/signup",
        "/api/auth/signout",
    }
    # Allow preflight OPTIONS
    if request.method == "OPTIONS":
        return  
    if request.path in allowed_paths:
        return

    if "email" not in session:
        return jsonify(message="Please log in again"), 401

    current_time = datetime.now(timezone.utc).timestamp()
    last_active = session.get("last_active")
    if not last_active:
        session.clear()
        return jsonify(message="Session missing or invalid, please log in again"), 401
    
    idle_limit = app.permanent_session_lifetime.total_seconds()
    if current_time - last_active > idle_limit: 
        print("Session expired for:", session.get("email"))
        session.clear()
        return jsonify(message="Session expired, please log in again"), 401

    session["last_active"] = current_time


# ---- Health ----
@app.get("/api/health")
def health():
    return jsonify(
        ok=True,
        service="campuscybersecurity",
        time=datetime.now(timezone.utc).isoformat(),
    )


# ---- Auth ----
@app.post("/api/auth/signup")
def signup():
    data = request.get_json() or {}

    student_id = data.get("institutionId")
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    institution_name = data.get("institutionName") or "UNKNOWN"

    # Basic validation
    if not all([student_id, name, email, password, institution_name]):
        return jsonify(message="Missing required fields"), 400
    if not valid_password(password):
        return jsonify(
            message="Password must include at least 8 characters, one uppercase, one lowercase, one digit, and one special character"
        ), 400

    # Institution exists?
    cursor.execute(
        "SELECT * FROM INSTITUTIONS WHERE institution_name = %s", (institution_name,)
    )
    institution = cursor.fetchone()
    if not institution:
        return jsonify(message="Institution not found"), 404

    # Existing student?
    cursor.execute(
        "SELECT * FROM STUDENT_INSTITUTIONS WHERE student_id=%s OR email=%s",
        (student_id, email),
    )
    existing = cursor.fetchone()
    if existing:
        return jsonify(message="Account already exists"), 409

    # Create account
    pw_hash = bcrypt.generate_password_hash(password).decode("utf-8")
    try:
        cursor.execute(
            """
            INSERT INTO STUDENT_INSTITUTIONS (student_id, name, email, password_hash, is_verified, last_login)
            VALUES (%s, %s, %s, %s, %s, %s)
        """,
            (student_id, name, email, pw_hash, False, datetime.now(timezone.utc)),
        )
        db.commit()
    except Exception as e:
        print("DB INSERT ERROR:", e)
        return jsonify(message="Database insert failed", error=str(e)), 500

    # Set session and return public user
    session.permanent = True
    session["email"] = email
    session["last_active"] = datetime.now(timezone.utc).timestamp()

    row = get_user_by_email(email)
    return jsonify(ok=True, user=user_public_fields(row)), 201


@app.post("/api/auth/signin")
def signin():
    data = request.json or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify(message="email and password are required"), 400

    user = get_user_by_email(email)

    # BUGFIX: use OR (and avoid indexing user if None)
    if not user or not bcrypt.check_password_hash(user["password_hash"], password):
        return jsonify(message="INVALID email or password"), 401

    session.permanent = True
    session["email"] = email
    session["last_active"] = datetime.now(timezone.utc).timestamp()

    cursor.execute(
        "UPDATE STUDENT_INSTITUTIONS SET last_login=%s WHERE email=%s",
        (datetime.now(timezone.utc), email),
    )
    db.commit()

    return jsonify(ok=True, message="signin successful", user=user_public_fields(user)), 200


@app.post("/api/auth/signout")
def signout():
    session.clear()
    return jsonify(ok=True), 200


# ---- Profile / Me ----
@app.get("/api/me")
def me():
    email = session.get("email")
    if not email:
        return jsonify(message="Not authenticated"), 401
    row = get_user_by_email(email)
    if not row:
        return jsonify(message="User not found"), 404
    return jsonify(user=user_public_fields(row)), 200


@app.patch("/api/me")
def update_me():
    email = session.get("email")
    if not email:
        return jsonify(message="Not authenticated"), 401

    # Support JSON or multipart (future: photo upload)
    name = None
    photo_url = None

    if request.content_type and request.content_type.startswith("multipart/form-data"):
        name = request.form.get("name")
        print("Parsed form name:", name)  # debug
        # file = request.files.get("photo")  # handle later if you implement uploads
        # Save file -> set photo_url
    else:
        data = request.get_json(silent=True) or {}
        name = data.get("name")
        photo_url = data.get("photoUrl")
        print("Parsed JSON name:", name, "photoUrl:", photo_url)  # debug

    if not name and not photo_url:
        return jsonify(message="No updates provided"), 400

    sets = []
    vals = []
    if name:
        sets.append("name=%s")
        vals.append(name)
    if photo_url is not None and column_exists("STUDENT_INSTITUTIONS", "photo_url"):
        sets.append("photo_url=%s")
        vals.append(photo_url)

    if not sets:
        # nothing to update (e.g., tried to set photoUrl but column missing)
        row = get_user_by_email(email)
        return jsonify(user=user_public_fields(row)), 200

    vals.append(email)
    try:
        cursor.execute(
            f"UPDATE STUDENT_INSTITUTIONS SET {', '.join(sets)} WHERE email=%s",
            tuple(vals),
        )
        db.commit()
    except Exception as e:
        print("DB UPDATE ERROR:", e)
        return jsonify(message="Update failed", error=str(e)), 500

    row = get_user_by_email(email)
    return jsonify(user=user_public_fields(row)), 200


@app.post("/api/auth/change-password")
def change_password():
    if "email" not in session:
        return jsonify(message="Not authenticated"), 401

    data = request.get_json() or {}
    old_pw = data.get("oldPassword")
    new_pw = data.get("newPassword")

    if not old_pw or not new_pw:
        return jsonify(message="Both oldPassword and newPassword are required"), 400
    if not valid_password(new_pw):
        return jsonify(
            message="New password does not meet complexity requirements"
        ), 400

    email = session["email"]
    row = get_user_by_email(email)
    if not row or not bcrypt.check_password_hash(row["password_hash"], old_pw):
        return jsonify(message="Current password is incorrect"), 403

    new_hash = bcrypt.generate_password_hash(new_pw).decode("utf-8")
    cursor.execute(
        "UPDATE STUDENT_INSTITUTIONS SET password_hash=%s WHERE email=%s",
        (new_hash, email),
    )
    db.commit()

    return jsonify(ok=True, message="Password changed successfully"), 200


# ---- Settings (optional / resilient) ----
@app.patch("/api/me/settings")
def update_settings():
    if "email" not in session:
        return jsonify(message="Not authenticated"), 401

    data = request.get_json() or {}
    notifications_enabled = bool(data.get("notificationsEnabled"))

    email = session["email"]

    if column_exists("STUDENT_INSTITUTIONS", "notifications_enabled"):
        try:
            cursor.execute(
                "UPDATE STUDENT_INSTITUTIONS SET notifications_enabled=%s WHERE email=%s",
                (notifications_enabled, email),
            )
            db.commit()
        except Exception as e:
            print("SETTINGS UPDATE ERROR:", e)
            return jsonify(message="Settings update failed", error=str(e)), 500
        row = get_user_by_email(email)
        return jsonify(user=user_public_fields(row)), 200
    else:
        # Fallback: keep it in session so frontend still sees a change
        session["notifications_enabled"] = notifications_enabled
        # Return merged-esque response
        row = get_user_by_email(email)
        user = user_public_fields(row)
        user["notificationsEnabled"] = notifications_enabled
        return jsonify(user=user, note="Stored in session (DB column missing)"), 200


# ---- Clear module history (stub you can wire to your schema) ----
@app.post("/api/modules/clear-history")
def clear_history():
    if "email" not in session:
        return jsonify(message="Not authenticated"), 401

    # TODO: delete/reset rows in your real progress table(s) keyed by student_id/email.
    session["module_history_cleared_at"] = datetime.now(timezone.utc).isoformat()
    return jsonify(ok=True, message="Module history cleared (stub)."), 200


# ---- Certificates (stub that returns 404 by default) ----
@app.get("/api/certificates/latest")
def latest_certificate():
    if "email" not in session:
        return jsonify(message="Not authenticated"), 401

    # TODO: fetch latest certificate binary for the user.
    # For now, return 404 so frontend shows a friendly error.
    return jsonify(message="No certificate available"), 404

    # Example if you have a PDF blob:
    # pdf_bytes = b"%PDF-1.4 ...\n%%EOF"
    # return send_file(BytesIO(pdf_bytes),
    #                  mimetype="application/pdf",
    #                  as_attachment=True,
    #                  download_name="certificate.pdf")


# ---- Main ----
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
