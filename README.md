# Task Management System

A full-stack Task Management application built using the MERN stack. The application allows users to register, log in securely, and efficiently manage their daily tasks through a clean and responsive interface.

---

## Features

### Authentication

* User registration
* Secure user login
* JWT-based authentication
* Protected routes
* User logout

### Task Management

* Create new tasks
* Update existing tasks
* Delete tasks
* Mark tasks as completed or pending
* View all tasks
* Organize tasks efficiently

### User Interface

* Responsive design
* Clean and modern UI
* Toast notifications
* Fast client-side routing using React Router

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Redux
* Redux Thunk
* Axios
* React Toastify
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt

---

## Project Structure

```
task-manager/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the project

```bash
cd task-manager
```

---

## Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

Example:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Run the backend server.

```bash
npm start
```

or

```bash
npm run dev
```

The backend will run on:

```
http://localhost:5000
```

---

## Frontend Setup

Open another terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the React application.

```bash
npm start
```

The frontend will run on:

```
http://localhost:3000
```

---

## Environment Variables

Backend `.env`

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Frontend `.env` (if applicable)

```env
REACT_APP_API_URL=http://localhost:5000
```

For production:

```env
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

---

## API Overview

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`
* POST `/api/auth/logout`

### Tasks

* GET `/api/tasks`
* POST `/api/tasks`
* PUT `/api/tasks/:id`
* DELETE `/api/tasks/:id`

---

## Deployment

### Frontend

The frontend can be deployed on:

* Vercel
* Netlify

### Backend

The backend can be deployed on:

* Render
* Railway

### Database

MongoDB Atlas is used as the cloud database.

---

## Future Improvements

* Task categories
* Task priorities
* Due dates
* Search functionality
* Task filtering
* Dark mode
* Drag-and-drop task organization
* Email notifications
* User profile management
* Team collaboration
* File attachments
* Activity history

---

## Learning Outcomes

This project demonstrates practical knowledge of:

* React.js
* Express.js
* MongoDB
* REST APIs
* JWT Authentication
* Redux State Management
* CRUD Operations
* API Integration
* Client-Server Architecture
* Full-Stack Web Development

---

## Author

**Prakash Singh**

GitHub: https://github.com/prakash97190

---

## License

This project is intended for educational and portfolio purposes.
