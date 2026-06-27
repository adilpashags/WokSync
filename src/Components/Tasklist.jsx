import React from 'react';

export default function Tasklist({
  tasks,
  updateTask,
  deleteTask
}) {

  return (
    <div>

      <ul className="task-list">

        {tasks.map((task, index) => (

          <li key={index}>

            <div>
              <span
                className={
                  task.completed
                    ? "completed"
                    : ""
                }
              >
                {task.text}
              </span>

              <small>
                ({task.priority}, {task.category})
              </small>
            </div>

            <div>

              <button
                onClick={() =>
                  updateTask(index)
                }
              >
                {task.completed
                  ? "Undo"
                  : "Complete"}
              </button>

              <button
                onClick={() =>
                  deleteTask(index)
                }
              >
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>
  );
}