// AddTaskForm.js
import React, { useState } from 'react';

const AddTaskForm = ({ onAddTask }) => {
    const [taskTitle, setTaskTitle] = useState('');

    const handleAddTask = () => {
        if (taskTitle.trim() !== '') {
            onAddTask(taskTitle);
            setTaskTitle('');
        }
    };

    return (
        <div>
            <input type="text" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} />
            <button onClick={handleAddTask}>Add Task</button>
        </div>
    );
};

export default AddTaskForm;