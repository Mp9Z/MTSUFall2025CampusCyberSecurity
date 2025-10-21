# MTSUFall2025CampusCyberSecurity

Interactive campus cybersecurity learning platform built with **Flask (Python)** and **React (JavaScript)**.

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <repo-url>
cd MTSUFall2025CampusCyberSecurity
```

2. Backend Setup (Flask / Python)
Create and activate a virtual environment:
```
python3 -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows
```
Install dependencies:
```
pip install -r server/requirements.txt
```
Run the server (default port = 5000):
```
python server/app.py
```
4. Frontend Setup (React)
Open a second terminal and go into the client folder:
```
cd client
Install dependencies:
npm install
```
Start the client (default port = 5173):
```
npm run dev
```
6. Running the Project
7. 
Open two terminals:
Terminal 1 → run the Flask server
```
python server/app.py
```
Terminal 2 → run the React client
```
npm run dev
```
open third terminal

cd sql
mysql -u root -p
SOURCE tableSchema.sql;
SOURCE mock.sql;
SHOW DATABASES;
USE CYBERCAMPUS;
SHOW TABLES;
SELECT * FROM STUDENT_INSTITUTIONS;

Visit the app in your browser:

http://localhost:5173

The React client proxies API requests to Flask (/api/... → http://localhost:5000).

9. Common Issues
Port 5000 already in use → Kill the process:
```
kill -9 $(lsof -t -i :5000)
```
Or run Flask on another port:
```
flask run --port=5001
```


🔀 Git Workflow (Team Standard)
Always pull latest changes before starting work:
```
git checkout main
git pull origin main
```
Create a feature branch:
```
git checkout -b your-feature-branch
```
Make changes → add → commit:
```
git add .
git commit -m "Describe your changes here"
```
Push branch to GitHub:
```
git push origin your-feature-branch
```
Open a Pull Request (PR) on GitHub
Go to the repo on GitHub.
Compare & create PR into main.
Wait for approval and merge.
After merging:
```
git checkout main
git pull origin main
git branch -d your-feature-branch              # delete local branch
git push origin --delete your-feature-branch   # delete remote branch
```



## 🚀 Getting Started with DB Locally

### Step1

Copy .envexample -> a new .env file in same location and replace username and password with your local mysql user and pass

### Step2

Run start.sql, tableSchema.sql, and inset data(run querries) for mock.sql


### step3

Run as normal with Getting Started Commands
TIP: (Make sure your run virtual environment before running server)

### step4
Register with your email, name, and choose and existing institution from Institution Table


### step5

Login and everything should work 

(I will work on sql alchemy implementation)


