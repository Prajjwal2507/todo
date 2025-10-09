# Todo App

A modern, full-stack Todo application built with **React**, **Node.js**, **Express**, and **MongoDB**.  
This app allows users to **add, view, mark as complete, and delete todos** with a clean, responsive, and modern UI.

---

## 🌟 Features

- **Add Todo**: Create a new todo with a title and description.  
- **View Todos**: See all todos fetched from the database.  
- **Mark as Complete**: Update a todo to completed status.  
- **Delete Todo**: Remove any todo permanently.  
- **Responsive Design**: Modern and colorful UI using CSS with hover effects.  
- **RESTful Backend**: Backend API follows RESTful conventions.  

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|-------------|------------------------------------|
| Frontend    | React, HTML, CSS                    |
| Backend     | Node.js, Express                    |
| Database    | MongoDB (via Mongoose)             |
| Validation  | Zod (for input validation)          |
| Communication | Fetch API (frontend → backend)    |
| Styling     | CSS (modern, responsive design)     |
| Other       | CORS enabled for cross-origin requests |

---

## 📁 Folder Structure

todo-app/
│
├── backend/
│ ├── app.js # Express server and routes
│ ├── bd.js # Mongoose connection & schema
│ ├── types.js # Zod validation schemas
│
├── frontend/
│ ├── src/
│ │ ├── App.js # Main React component
│ │ ├── App.css # Global styles
│ │ ├── components/
│ │ │ ├── CreateTodo.jsx
│ │ │ └── Todos.jsx
│
├── package.json
└── README.md


