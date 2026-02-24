# StudyBuddy 🚀

StudyBuddy is a full-stack web application that helps users manage courses and notes with AI-powered summarization.

This project was built as a hackathon MVP focusing on clean architecture, full CRUD functionality, and AI integration.

---

## 🔗 Live Demo

(https://study-buddy--lavudyasanthosh.replit.app)

---

## 🧠 Problem Statement

Students manage multiple courses and notes but lack a simple, organized platform with intelligent summarization.  
StudyBuddy solves this by providing:

- Structured course management
- Organized note tracking
- AI-generated summaries for quick revision

---

## ✨ Features

### 📚 Course Management
- Add new courses
- Update existing courses
- Delete courses
- View all courses in dashboard

### 📝 Notes Management
- Add notes under specific courses
- Update notes
- Delete notes
- View notes dynamically

### 🤖 AI Summarization
- Generate summaries for notes
- Display summary below original note
- Backend integration using OpenAI/Gemini API

---

## 🛠 Tech Stack

### Frontend
- React.js
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- SQLite

### Tools
- Replit (Development & Deployment)
- GitHub (Version Control)

---

## 🗂 Project Structure


client/ → React frontend
server/ → Express backend
shared/ → Shared schema/types


---

## ⚙️ Backend Architecture

- RESTful API structure
- Express routing
- SQLite relational database
- CORS & JSON middleware enabled
- AI summarization endpoint:

POST /notes/:id/summarize


---

## 🚀 How to Run Locally

```bash
npm install
npm run dev

Server runs on:

http://localhost:3000
