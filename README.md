# TaskFlow – Kanban Task Management Dashboard

A modern and responsive Kanban task management dashboard built using HTML, CSS, and JavaScript. TaskFlow provides an interactive workspace to organize tasks, track progress, and manage daily activities efficiently.

## ✨ Features

### Week 1 – Dashboard UI
- Clean and professional dashboard UI
- Sidebar navigation
- Task statistics cards
- Three-column Kanban board (To Do, In Progress, Done)
- Responsive layout for mobile, tablet, and desktop
- Interactive hover effects

### Week 2 – Dynamic Task Management
- Dynamic task rendering using JavaScript arrays
- Add new tasks dynamically
- Edit existing tasks
- Move tasks between Kanban columns
- Delete tasks with confirmation
- Dynamic column task counters
- Task priority indicators
- Dashboard statistics and completion percentage

### Week 3 – Data Persistence & API Integration
- Save tasks using browser Local Storage
- Automatically restore saved tasks after page refresh
- Handle empty or invalid Local Storage data safely
- Import starter tasks from JSONPlaceholder API
- Display imported tasks in the correct Kanban columns
- Loading indicator while importing tasks
- Friendly error messages using try/catch
- Search and filter tasks by title in real time
- Clear search to display all tasks

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- DOM Manipulation
- Event Delegation
- JavaScript Arrays
- Local Storage API
- Fetch API
- JSON
- Async/Await
- Try/Catch Error Handling
- CSS Grid
- Flexbox
- Media Queries
- Font Awesome

## 📸 Screenshots

### Dashboard Overview
![TaskFlow Dashboard](screenshots/dashboard.png)

### Kanban Board
![TaskFlow Kanban Board](screenshots/kanban-board.png)

### Week 2 – Dynamic Task Rendering
![Dynamic Rendering](screenshots/dynamic-rendering.png)

### Week 2 – Add Task
![Add Task](screenshots/add%20task.png)

### Week 2 – Task Management
![Task Management](screenshots/task%20management.png)

### Week 2 – Delete Task
![Delete Task](screenshots/delete%20task.png)

### Week 3 – API Task Import
![API Task Import](screenshots/api-import.png)

### Week 3 – Live Task Search
![Live Task Search](screenshots/live-search.png)

## 📁 Project Structure

```text
TaskFlow-Kanban/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── dashboard.png
    ├── kanban-board.png
    ├── dynamic-rendering.png
    ├── add task.png
    ├── task management.png
    ├── delete task.png
    ├── api-import.png
    └── live-search.png
```

## 🚀 Getting Started

1. Clone this repository:

```bash
git clone https://github.com/TamannaMittal/TaskFlow-Kanban.git
```

2. Open the project folder.
3. Open `index.html` in your browser.

## 🌐 API Integration

TaskFlow imports starter tasks from the JSONPlaceholder API:

`https://jsonplaceholder.typicode.com/todos?_limit=5`

Imported tasks are mapped to the Kanban board based on their completion status.

## 💾 Data Persistence

TaskFlow uses browser Local Storage to save task data. Tasks remain available after refreshing the browser, and the application safely handles an empty storage state.

## 📱 Responsive Design

The dashboard is designed to adapt to different screen sizes, including desktops, tablets, and mobile devices.

## 👩‍💻 Author

Created as part of a Full Stack Engineer Virtual Internship.

---

**TaskFlow – Organize. Prioritize. Achieve.**