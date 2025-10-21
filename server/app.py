from flask import Flask, jsonify,request,session
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import mysql.connector
from dotenv import load_dotenv
import os
import re
from datetime import datetime, timezone,timedelta

load_dotenv() 



app = Flask(__name__)
# CORS(app) -> replace with:
CORS(app, supports_credentials=True, resources={r"/*": {"origins": "http://localhost:5173"}})

bcrypt=Bcrypt(app)
app.secret_key = os.getenv("SECRET_KEY", "dev_secret_key_123")
app.permanent_session_lifetime=timedelta(minutes=5)

# Database connection setup
db=mysql.connector.connect(
    host="localhost",
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASS"),  
    database="CYBERCAMPUS"
)
cursor=db.cursor(dictionary=True)

#check password complexity

def valid_password(password):
    if len(password) < 8:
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

# timeout after 5 minutes of inactivity
@app.before_request
def check_session():
    allowed_paths = ["/api/auth/signin", "/api/auth/signup"]
    if request.path in allowed_paths:
        return
    if "email" not in session:
        return jsonify(message="Please log in again"), 401
    current_time = datetime.now(timezone.utc).timestamp()
    last_active = session.get("last_active")
    if not last_active:
        session.clear()
        return jsonify(message="Session missing or invalid, please log in again"), 401
    if current_time - last_active > 300:
        print("Session expired for:", session.get("email"))
        session.clear()
        return jsonify(message="Session expired, please log in again"), 401
    session["last_active"] = current_time


@app.get("/api/health")
def health():
    return jsonify(
        ok=True,
        service="campuscybersecurity",
        time=datetime.now(timezone.utc).isoformat()
    )
db = mysql.connector.connect(
    host="localhost",
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASS"),
    database="CYBERCAMPUS"
)
cursor = db.cursor(dictionary=True)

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
        return jsonify(message="Password must include at least 8 characters, one uppercase, one lowercase, one digit, and one special character"), 400

    # Check institution exists
    cursor.execute("SELECT * FROM INSTITUTIONS WHERE institution_name = %s", (institution_name,))
    institution = cursor.fetchone()
    if not institution:
        return jsonify(message="Institution not found"), 404

    # Check if student already exists
    cursor.execute("SELECT * FROM STUDENT_INSTITUTIONS WHERE student_id=%s OR email=%s", (student_id, email))
    existing = cursor.fetchone()
    if existing:
        return jsonify(message="Account already exists"), 409

    # Hash password
    pw_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    # Insert new student
    try:
        cursor.execute("""
            INSERT INTO STUDENT_INSTITUTIONS (student_id, name, email, password_hash, is_verified)
            VALUES (%s, %s, %s, %s, %s)
        """, (student_id, name, email, pw_hash, False))
        db.commit()
    except Exception as e:
        print("DB INSERT ERROR:", e)
        return jsonify(message="Database insert failed", error=str(e)), 500

    return jsonify(message="Registration successful"), 201



@app.post("/api/auth/signin")
def signin():
    data=request.json or {}
    email=data.get("email")
    password=data.get("password")

    if not email or not password:
        return jsonify(message="email and password are required"), 400
    
    cursor.execute("SELECT * FROM STUDENT_INSTITUTIONS WHERE email=%s", (email,))
    user=cursor.fetchone()

    if not user and not bcrypt.check_password_hash(user['password_hash'], password):
        return jsonify(message="INVALID email or password"), 401

    session.permanent=True
    session["email"]=email
    session["last_active"]=datetime.now(timezone.utc).timestamp()

    cursor.execute("UPDATE STUDENT_INSTITUTIONS SET last_login=%s WHERE email=%s", (datetime.now(timezone.utc), email))
    db.commit()
    return jsonify(ok=True, message="signin successful"), 200

@app.post("/api/auth/signout")
def signout():
    session.clear()
    return jsonify(ok=True), 200


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
