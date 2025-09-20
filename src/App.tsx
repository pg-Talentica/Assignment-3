import { useCallback } from "react";
import Column from "./components/Column";
import AddTaskForm from "./components/AddTaskForm";
import type { Task, TaskStatus } from "./types/task";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./styles.css";

export default function App() {
    const [tasks, setTasks] = useLocalStorage<Task[]>("flowboard-tasks", []);

    const addTask = useCallback(
        (title: string) => {
            setTasks([...tasks, { id: Date.now().toString(), title, status: "todo" }]);
        },
        [tasks, setTasks]
    );

    const moveTask = useCallback(
        (id: string, newStatus: TaskStatus) => {
            setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
        },
        [tasks, setTasks]
    );

    const deleteTask = useCallback(
        (id: string) => {
            setTasks(tasks.filter((t) => t.id !== id));
        },
        [tasks, setTasks]
    );

    return (
        <div className="app">
            <div className="taskInput">
                <AddTaskForm onAdd={addTask} />
            </div>
            <div className="columns">
                <Column
                    title="To Do"
                    status="todo"
                    tasks={tasks}
                    onMove={moveTask}
                    onDelete={deleteTask}
                >
                </Column>
                <Column
                    title="In Progress"
                    status="inprogress"
                    tasks={tasks}
                    onMove={moveTask}
                    onDelete={deleteTask}
                />
                <Column
                    title="Done"
                    status="done"
                    tasks={tasks}
                    onMove={moveTask}
                    onDelete={deleteTask}
                />
            </div>

        </div>
    );
}


