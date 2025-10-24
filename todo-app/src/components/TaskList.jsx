import React from "react";
import "./TaskList.css";

function TaskList({ tasks, onDelete, onComplete, title }) {
  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityOrder = { High: 1, Medium: 2, Low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const emptyMessage =
    title === "Completed Tasks"
      ? "No task completed yet."
      : "No tasks added yet.";

  return (
    <div className="task-list">
      <h2>{title}</h2>
      {sortedTasks.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <ul>
          {sortedTasks.map((task, index) => (
            <li
              key={index}
              className={`task-item ${task.priority.toLowerCase()}`}
            >
              <div className="task-header">
                <input
                  type="checkbox"
                  checked={task.completed}
                  disabled={task.completed}
                  onChange={() => onComplete(index)}
                />
                <h3>{task.title}</h3>
                {!task.completed && (
                  <span className="delete" onClick={() => onDelete(index)}>
                    ❌
                  </span>
                )}
              </div>
              <p>{task.description}</p>
              <span className="priority">{task.priority} Priority</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
