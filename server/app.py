from flask import Flask, jsonify,request,session,redirect
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import mysql.connector
from dotenv import load_dotenv
import os
import re
from datetime import datetime, timezone,timedelta

load_dotenv() 



app = Flask(__name__)
CORS(app)
bcrypt=Bcrypt(app)
app.secret_key=os.getenv("FLASK_SECRET_KEY")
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
    allowed_paths = ["/api/auth/signin", "/api/auth/signup", "/api/health"]
    if request.path in allowed_paths:
        return
    if "email" not in session:
        return jsonify(message="Please log in again"), 401
    current_time = datetime.now(timezone.utc).timestamp()
    last_active = session.get("last_active", current_time)
    if current_time - last_active > 300:
        session.clear()
        return jsonify(message="session is expired please log in again"), 401
    session["last_active"] = current_time



@app.get("/api/health")
def health():
    return jsonify(
        ok=True,
        service="campuscybersecurity",
        time=datetime.now(timezone.utc).isoformat()
    )

# --- Auth placeholders (for later wiring) ---
@app.post("/api/auth/signup")
def signup():
    data=request.json or {}
    student_id=data.get("student_id") or "UNKNOWN"
    name=data.get("name") or "UNKNOWN"
    email=data.get("email")
    password=data.get("password")

    if not name or not email or not password:
        return jsonify(message="name, email, and password are required"), 400
    if not valid_password(password):
        return jsonify(message="password does not meet complexity requirements"), 400
    
    
    cursor.execute("SELECT * FROM STUDENT_INSTITUTIONS WHERE email=%s", (email,))
    if cursor.fetchone():
        return jsonify(message="email already registered"), 400
    
    pw_hash=bcrypt.generate_password_hash(password).decode('utf-8')

    cursor.execute(
        "INSERT INTO STUDENT_INSTITUTIONS(student_id,name, email, password_hash) VALUES (%s, %s, %s, %s)",
        (student_id,name, email, pw_hash,)
    )
    db.commit()
    return jsonify(message="signup successful"), 201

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

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
