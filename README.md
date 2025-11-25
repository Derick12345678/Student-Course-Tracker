# Student Course Tracker

Assignment 3 for soen387.  
A full-stack web application for managing university courses, teachers, students, sections, and grades.
 
Frontend: React (Vite), TailwindCSS, shadcn/ui  
Backend: Node.js + Express  
Database: MySQL

------------------------------------------------------------
## 1. Clone the Repository
------------------------------------------------------------

Run the following:

git clone https://github.com/Derick12345678/Student-Course-Tracker.git  
cd Student-Course-Tracker


------------------------------------------------------------
## 2. Database Setup (MySQL)
------------------------------------------------------------

Step 1 — Open MySQL Workbench or your SQL client.

Step 2 — Create the database and all tables:

Run all of the queries in the db_creation.txt file.  
backend --> src --> config --> db_creation.txt

Step 3 — Insert sample data:

Run all of the queries in the db_inserts.txt file.  
backend --> src --> config --> db_inserts.txt

------------------------------------------------------------
## 3. Backend Setup
------------------------------------------------------------

Step 1 — Open a terminal and navigate to backend:

`cd backend`

Step 2 — Install backend dependencies:

`npm install`

Step 3 — Create a .env file in /backend and paste the following:  
(Replace YOUR_PASSWORD with your db password)  

PORT=3002  
DB_HOST=localhost  
DB_USER=root  
DB_PASS=YOUR_PASSWORD  
DB_NAME=student_course_tracker  

Step 4 — Start the backend:

`node server.js`

If successful:

Backend running on http://localhost:3002


------------------------------------------------------------
## 4. Frontend Setup
------------------------------------------------------------

Open a new terminal and navigate to frontend:

`cd frontend/vite-project`

Install dependencies:

`npm install`

Start the frontend:

`npm run dev`

Runs at:

http://localhost:5173


------------------------------------------------------------
## 5. Running Both Servers
------------------------------------------------------------

Backend:
`cd backend
node server.js`

Frontend:
`cd frontend/vite-project
npm run dev`

------------------------------------------------------------
## 6. Done
------------------------------------------------------------

Now the application should be running on port 5173!
