# QuickTask – MERN + Python Task Management App

## Overview
QuickTask is a personal task management application built using the MERN stack with a separate Python analytics microservice.
The application allows users to manage tasks efficiently while providing real-time productivity insights through analytics.

## Tech Stack
- Frontend: React.js
- Backend: Node.js, Express.js
- Database: MongoDB
- Auth: JWT
- Analytics: Python (FastAPI, PyMongo)


## Features

### User Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- Logout functionality

### Task Management
- Create, read, update, and delete tasks
- Task fields:
  - Title
  - Description (optional)
  - Priority (Low, Medium, High)
  - Status (Todo, Completed)
  - Due date (optional)
- Edit and delete tasks
- Change task status

### Task Organization
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by due date, priority, or creation date

### Dashboard & Analytics
- Total task count
- Completed vs pending tasks
- Completion rate
- Priority distribution chart
- Auto-refresh dashboard when tasks change

### Python Analytics Microservice
- User statistics endpoint
- Productivity trend analysis over a date range

## Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB

## Setup

### Backend
cd backend
npm install
node server.js

### Analytics Service
cd analytics-service
pip install fastapi uvicorn pymongo
uvicorn main:app --reload

### Frontend
cd frontend
npm install
npm start

## Environment Variables
MONGO_URI=mongodb://localhost:27017/taskdb
JWT_SECRET=your_secret_key


## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- CRUD /api/tasks
- GET /analytics/user/{userId}
- GET /analytics/productivity/{userId}


##  Application Screenshots

###  Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/register.png)

###  Dashboard
![Dashboard](screenshots/dashboard.png)

###  Tasks Page
![Tasks Page](screenshots/tasks.png)

## Folder Structure
Task-Analytics-App/
├── frontend/
├── backend/
├── analytics-service/
├── screenshots/
├── .gitignore
└── README.md
