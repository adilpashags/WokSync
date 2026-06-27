import React from 'react';

export default function Progresstracker({
  tasks,
  clearTasks
}) {

  const totalTasks = tasks.length;

  const completedTasks =
    tasks.filter(task => task.completed).length;

  const progress =
    totalTasks === 0
      ? 0
      : (completedTasks / totalTasks) * 100;

  return (
    <div className="progress-tracker">

      <p>
        {completedTasks} of {totalTasks} tasks completed
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <button
        className="clear-btn"
        onClick={clearTasks}
      >
        Clear All Tasks
      </button>

    </div>
  );
}