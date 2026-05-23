# My Health Diary

A calm, beautiful full-stack healthcare tracking app for dialysis & CKD patients.

**Stack:** React + Vite + Tailwind + Recharts + Framer Motion · Node + Express + MongoDB + JWT

---

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env       # paste your MONGO_URI + JWT_SECRET
npm install
npm run dev                # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

Open http://localhost:5173, sign up, and you're in.

---

## Features
- JWT auth (signup / login / logout / forgot-password UI), persistent session, axios interceptor, protected routes
- Dashboard: greeting, last session, quick stats, weight/BP/fluid charts
- Dialysis log CRUD with search & filter
- Medication tracker CRUD
- Reports (weekly/monthly summaries, averages, totals)
- Profile (CKD stage, emergency contact, photo upload, logout)
- Bonus: dark mode, water intake, mood tracker, mobile-first responsive

## Project Structure
```
backend/   Express + Mongoose, MVC (models / controllers / routes / middleware)
frontend/  React + Vite, /api service layer, AuthContext, ProtectedRoute
```

## Security note
**Rotate the MongoDB password you shared in chat.** Anyone with that string has full DB access.
