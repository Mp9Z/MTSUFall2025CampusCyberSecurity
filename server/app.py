from flask import Flask, jsonify
from flask_cors import CORS
from datetime import datetime, timezone

app = Flask(__name__)
CORS(app)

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
    return jsonify(message="signup placeholder"), 201

@app.post("/api/auth/signin")
def signin():
    return jsonify(message="signin placeholder"), 200

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
