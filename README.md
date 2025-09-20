# FlowBoard

FlowBoard is a lightweight Kanban-style task manager inspired by Trello.  
It allows you to add tasks, drag them across three fixed columns, and delete them.  
Tasks are persisted in **localStorage** (no backend).

---

## 🚀 Features
- Three fixed columns: **To Do**, **In Progress**, **Done**
- Add tasks (title only)
- Drag & Drop tasks between columns (no external libraries)
- Delete tasks from any column
- Data persisted in `localStorage`

## ⚙️ Installation & Run
```bash
# Clone repository
git clone https://github.com/pg-Talentica/Assignment-3.git
cd Assignment-3

# Install dependencies
npm install

# Start dev server
npm run dev

Open http://localhost:5173/

🛠️ Tech Stack

React 18

TypeScript

HTML5 Drag & Drop API

localStorage (persistence)

---

## Explanation
- **Components folder** → UI building blocks (form, card, column).
- **Hooks folder** → Custom reusable logic (localStorage persistence).
- **Types folder** → Strong typing and central type definitions.
- **App.tsx** → Central app logic, maintains global state of tasks.
- **index.tsx** → Entry point that mounts the app.
