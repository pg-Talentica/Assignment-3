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

---

## 📂 Project Structure
src/
components/
Column.tsx # Column component
TaskCard.tsx # Individual task card
AddTaskForm.tsx # Input for adding tasks
hooks/
useLocalStorage.ts # LocalStorage persistence hook
types/
task.ts # Task and TaskStatus type definitions
App.tsx
index.tsx
styles.css
global.d.ts

---

## ⚙️ Installation & Run
```bash
# Clone repository
git clone <your-repo-url>
cd flowboard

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

## 📄 `PROJECT_STRUCTURE.md`
```md
# Project Structure

src/
components/
AddTaskForm.tsx → Input field + button to add new tasks
TaskCard.tsx → Represents a single draggable task
Column.tsx → Represents one of the board columns
hooks/
useLocalStorage.ts → Custom hook for state persistence
types/
task.ts → TypeScript types for Task and TaskStatus
App.tsx → Root component, orchestrates state
index.tsx → Application entry point
styles.css → Global styling
global.d.ts → Type declaration for CSS imports

---

## Explanation
- **Components folder** → UI building blocks (form, card, column).
- **Hooks folder** → Custom reusable logic (localStorage persistence).
- **Types folder** → Strong typing and central type definitions.
- **App.tsx** → Central app logic, maintains global state of tasks.
- **index.tsx** → Entry point that mounts the app.
