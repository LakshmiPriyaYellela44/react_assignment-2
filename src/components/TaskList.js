// TaskList.js
import React from 'react';

const TaskList = ({ tasks, onDeleteTask }) => {
  return (
    <div className='task-list'>
      <h3>Tasks</h3>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => onDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;