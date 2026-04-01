// TodoApp component
import React, { useState } from 'react';

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if(newTask.trim() !== '') {
      setTasks([...tasks, { id: tasks.length + 1, title: newTask }]);
      setNewTask('');
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <div>
      <input type='text' value={newTask} onChange={(e) => setNewTask(e.target.value)} />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.title} <button onClick={() => deleteTask(task.id)}>Delete</button></li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;