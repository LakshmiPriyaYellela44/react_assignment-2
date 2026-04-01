// tasks.js
let tasks = [];

const getAllTasks = () => {
    return tasks;
};

const addTask = (task) => {
    tasks.push(task);
};

const deleteTask = (taskId) => {
    tasks = tasks.filter(task => task.id !== taskId);
};

const updateTask = (taskId, newTitle) => {
    tasks = tasks.map(task => task.id === taskId ? { ...task, title: newTitle } : task);
};

module.exports = {
    getAllTasks,
    addTask,
    deleteTask,
    updateTask
};