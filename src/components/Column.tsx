import type { Task, TaskStatus } from "../types/task";
import TaskCard from "./TaskCard";
import type { ReactNode } from "react";

interface ColumnProps {
    title: string;
    status: TaskStatus;
    tasks: Task[];
    onMove: (id: string, newStatus: TaskStatus) => void;
    onDelete: (id: string) => void;
    children?: ReactNode;
}

export default function Column({ title, status, tasks, onMove, onDelete, children }: ColumnProps) {
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData("taskId");
        if (taskId) onMove(taskId, status);
    };

    return (
        <div className="column-wrapper">
            <div className="heading">
                <h2>{title}</h2>
            </div>
            <div
                className="column"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                {children}
                {tasks
                    .filter((t) => t.status === status)
                    .map((t) => (
                        <TaskCard key={t.id} task={t} onDelete={onDelete} />
                    ))}
            </div>
        </div>
    );
}

