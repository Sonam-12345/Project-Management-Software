# 🗂️ Project Management Software

A simple **Project & Task Management System** built using **Node.js**, **React**, and **MongoDB**.  
This app helps manage projects, create tasks, and track their progress in an organized dashboard.

---

## 🚀 Tech Stack

- **Frontend:** React  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose ORM)  
- **API Testing:** Postman / Thunder Client  
- **Containerization:** Docker (Optional)

---

## 📦 Folder Structure

project-management/
│
├── backend/                 # Node.js + Express API
│   ├── models/              # Mongoose Schemas
│   ├── routes/              # API Routes
│   ├── controllers/         # Request Controllers
│   ├── seeder/             # Dummy data seeder scripts
│   ├── app.js            # App entry point
│
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── components/      # UI Components
│   │   ├── services/        # API calls (Axios)
│   │   ├── App.jsx
│   │   ├── main.jsx
│
├── docker-compose.yml
├── README.md
└── package.json

## ⚙️ Setup Instructions

### 1. Clone Repository
### 2. Open the project in Visual Studio.
### 3. Setup Backend

cd backend
npm install

Create a `.env` file in the backend folder:
PORT=5000
MONGO_URI=mongodb://localhost:27017/project_management

Start the backend server:
npm start

➡️ Backend runs on: **http://localhost:5000**

---

### 💻 3. Setup Frontend

cd ../frontend
npm install
npm run dev

➡️ Frontend runs on: **http://localhost:5173**

---

### 🧠 4. Run Seeder (Dummy Data)

To populate dummy data for projects and tasks:

cd backend
npm run seed

This command will:
- Clear existing data  
- Insert demo users, projects, and tasks  

📂 Seeder file location:  
`/backend/seeder/seed.js`

---

## 🌟 Features

### ✅ Project Management
- Create, edit, and delete projects  
- View all projects with details  

### ✅ Task Management
- Add, delete, and update tasks  
- Filter tasks by status  
- Mark tasks as “In Progress” or “Completed”  

### ✅ Dashboard
- Overview of total projects and logged In user projects  

### ✅ API Integration
- RESTful API architecture  
- Separate backend and frontend layers  

### ✅ Docker Support
- Run full stack easily with one command  
  docker-compose up --build

## ⚠️ Known Limitations

**File Uploads** — Attachments not yet supported for tasks  
**Notifications** — Email or in-app notifications pending  
**Access Control** — All users currently have admin privileges  
**Limited Filtering**
---

## 🐳 Docker Setup (Optional)

We can run the entire stack in containers using Docker:

docker-compose up --build

This will start:
- **Backend:** Node.js API  
- **Frontend:** React app  
- **Database:** MongoDB  

Access the app at:  
👉 **http://localhost:5173**

---
## License
This project is licensed under the [MIT License](LICENSE). Feel free to use, modify, and distribute it as per the terms of the license.

