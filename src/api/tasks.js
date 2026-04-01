// Mock API for managing tasks
let tasks = [
  { id: 1, title: 'Task 1' },
  { id: 2, title: 'Task 2' },
  { id: 3, title: 'Task 3' }
];

const getAllTasks = () => {
  return tasks;
};

const addTask = (title) => {
  tasks.push({ id: tasks.length + 1, title: title });
};

const deleteTask = (taskId) => {
  tasks = tasks.filter(task => task.id !== taskId);
};

export { getAllTasks, addTask, deleteTask };