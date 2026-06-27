import React, { useState, useEffect } from 'react';
import Taskform from './Components/Taskform';
import Tasklist from './Components/Tasklist';
import Progresstracker from './Components/Progresstracker';

export default function App() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed =
      !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks =
      tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Add this function
  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div className="app-container">

      <div className="header">
        <h1>Work Sync</h1>
        <p>The Friendly Task Manager</p>
      </div>

      <Taskform addTask={addTask} />

      <Tasklist
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <Progresstracker
        tasks={tasks}
        clearTasks={clearTasks}
      />

    </div>
  );
}