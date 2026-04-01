// TaskList.js
import React from 'react';

const TaskList = ({ tasks, onDeleteTask, onUpdateTask }) => {
    return (
        <div>
            <h2>Tasks</h2>
            <ul>
                {tasks.map(task => (
                    <li key={task.id}>
                        <span>{task.title}</span>
                        <button onClick={() => onDeleteTask(task.id)}>Delete</button>
                        <button onClick={() => onUpdateTask(task.id)}>Update</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;