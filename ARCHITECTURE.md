# Architecture

## Pattern
This project follows a **Component-based architecture** with **lifted state** in `App.tsx`.  
The global task list is managed in the root component and passed down as props.

---

## Component Hierarchy

App
├── AddTaskForm (input for new tasks)
├── Column (To Do)
│   └── TaskCard(s)
├── Column (In Progress)
│   └── TaskCard(s)
└── Column (Done)
    └── TaskCard(s)

---

## State Management
- State lives in `App.tsx` using `useLocalStorage` hook.
- Each task has:
  ```ts
  interface Task {
    id: string;
    title: string;
    status: "todo" | "inprogress" | "done";
  }

---

## Actions:

- addTask → Adds new task in To Do

- moveTask → Updates status when dropped in another column

- deleteTask → Removes task by id

## Drag & Drop Implementation

- No external libraries (as per assignment).

- Uses HTML5 Drag and Drop API:

- draggable set on each TaskCard

- onDragStart stores taskId in dataTransfer

- Column listens to onDrop, reads taskId, updates task status

## Why this approach?

- Minimal and native solution.

- No dependency overhead.

- Perfectly suited for a 3-column fixed layout.


