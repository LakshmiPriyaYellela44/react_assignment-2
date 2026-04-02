// AddTaskForm.js
import React, { useState } from 'react';

const AddTaskForm = ({ onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState('');

  const handleTaskTitleChange = (e) => {
    setTaskTitle(e.target.value);
  };

  const handleAddTask = () => {
    if (taskTitle.trim() !== '') {
      onAddTask(taskTitle);
      setTaskTitle('');
    }
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      handleAddTask();
    }}>
      <input type='text' value={taskTitle} onChange={handleTaskTitleChange} placeholder='Enter task title' />
      <button type='submit'>Add Task</button>
    </form>
  );
};

export default AddTaskForm;