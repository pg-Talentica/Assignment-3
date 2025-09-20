import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
    >
      <p>{task.title}</p>
      <div className="task-actions">
        <button onClick={() => onDelete(task.id)}>✕</button>
      </div>
    </div>
  );
}
