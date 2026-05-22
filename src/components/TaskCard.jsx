import React from "react";

const TaskCard = ({
  task,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">

      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">
          {task.title}
        </h2>

        <span className="bg-red-100 px-2 py-1 rounded text-sm">
          {task.priority}
        </span>
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <p>
          <strong>Type:</strong> {task.type}
        </p>

        <p>
          <strong>Project:</strong> {task.project}
        </p>

        <p>
          <strong>Assignee:</strong> {task.assignee}
        </p>

        <p>
          <strong>Status:</strong> {task.status}
        </p>

        <p>
          <strong>Due:</strong> {task.dueDate}
        </p>
      </div>

      <div className="mt-4 flex gap-2">

        <button
          onClick={() => onEdit(task)}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default TaskCard;