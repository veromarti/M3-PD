# Crudzaso - Task Manager

## 📌 Project Description

Crudzaso - Task Manager is a web application that allows users to create, view, edit, and organize tasks in a simple and intuitive way.
If logged-in as an admin you can view all the tasks created, and edit/delete them
Each tasks includes information such as title, description, author, priority, due-date and category. The project focuses on practicing JavaScript fundamentals, DOM manipulation, event handling, and data persistence using `JSON-server` and `local/sessionStorage`.

The application provides dynamic renderization to improve user experience and make task management easier.


## ✨ Features

The current implementation includes:

### 🔐 Authentication
- New user registration
- Login with hardcoded users
- Session storage for logged users
- Redirect if session is missing

### User View
- Own tasks listed
- Create/Edit/Delete Tasks
- Profile View

### Admin View
- All users tasks listed
- Edit/Delete Tasks

### 💡 General
- Dynamic rendering of tasks
- Each tasks shows title, description, category, author, priority
- Edit and delete buttons
- DOM updates without reload

### ✏️ Tasks Management
- Edit existing tasks in a modal
- Persist idea changes in `JSON-server`
- Save updated tasks and refresh feed


### 🌙 UI & UX
- Modular JS and consistent design
- Responsive design

---


## ▶️ How to Run Locally

1. For `JSON-server` implementation follow the following steps
    [JSON-Server Cheat-sheet](cheat-sheet-json-server.md).



2. Clone the repository:
   ```bash
   git clone <'https://github.com/veromarti/M3-PD.git'>

2. Navigate to the project folder:
    ```bash
    cd M3-PD

3. Open the project:

    - Open the index.html file directly in your browser
    or
    - Use a local server (recommended), for example with VS Code Live Server

4. The application will load and data will be stored automatically in the browser using `JSON-server`.

5. For admin log-in use the following credentials
    email: admin@mail.com
    password: 123456

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- LocalStorage
- SessionStorage
- Bootstrap
- JSON-server

## 

- All data (users, ideas, session) is stored in db.json
- This project is meant for learning frontend state handling and UI logic

## Author

Veronica Martinez Cadavid