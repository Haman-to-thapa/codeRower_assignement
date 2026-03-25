# 🚀 ConfigManager - Full-Stack Web Application

A modern, full-stack application for managing 2D grid configurations and updating remarks. Built with Node.js, Express, MongoDB, and React.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Frontend:** React.js (Vite), Tailwind CSS, Lucide React
- **Notifications:** React Hot Toast
- **API Client:** Axios

## 📂 Project Structure

```text
CodeRower/
├── backend/
│   ├── config/db.js         # database connection
│   ├── controllers/         # business logic
│   ├── models/Config.js     # mongoose schema
│   ├── routes/              # API endpoints
│   ├── server.js            # entry point
│   └── .env                 # environment variables
├── frontend/
│   ├── src/
│   │   ├── components/      # reusable UI parts
│   │   ├── pages/           # main page views
│   │   ├── api.js           # axios configuration
│   │   ├── App.jsx          # main layout & routing
│   │   └── index.css        # global styles & tailwind
│   └── tailwind.config.js   # styling configuration
└── README.md                # setup instructions
```

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- npm or yarn

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev # uses nodemon
   # OR
   node server.js
   ```
   *The backend will run on `http://localhost:8000`*

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`*

## 🔌 API Endpoints

- **GET `/api/configurations/:id`**: Fetches the 2D matrix for a specific `configurationId`.
- **PUT `/api/configurations/:id`**: Updates the `remark` for a specific `configurationId`.
  - Body: `{ "remark": "string" }`

## ✨ Features
- **Clean Card UI**: Premium dashboard feel using Tailwind CSS.
- **Dynamic Grid**: Auto-adjusting grid layout for any matrix size.
- **Robust Validation**: Handles empty inputs and invalid IDs.
- **Micro-Animations**: Smooth transitions and loading states.
- **Responsive**: Fully functional on mobile and desktop.

---
Built for CodeRower Assignment task by Antigravity.
