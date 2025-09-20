# Chat History

This file documents the AI-assisted coding journey.

---

### Iteration 1
- Started with a button-based approach for moving tasks.
- Implemented Add, Move, Delete functionality with state stored in localStorage.

### Iteration 2
- Issue with `TaskStatus` imports under `verbatimModuleSyntax` → fixed using `import type`.

### Iteration 3
- Replaced move buttons with **HTML5 drag & drop**.
- Implemented `onDragStart` and `onDrop` with `dataTransfer`.

### Iteration 4
- Columns not equal width due to extra wrapper in `App.tsx`.
- Fixed by making all columns direct siblings and passing `AddTaskForm` via children.

### Iteration 5
- Equal-width columns, centered layout fix by self debugging.

### Iteration 6
- Change the layout to show the Add Task form at the top and let the columns take 100% width for better design.