const STORAGE_KEYS = {
  USER: 'taskPlanner_user',
  TASKS: 'taskPlanner_tasks',
};

export const saveUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const loadUser = () => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER);
  return userData ? JSON.parse(userData) : null;
};

export const clearUser = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
};

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
};

export const loadTasks = () => {
  const tasksData = localStorage.getItem(STORAGE_KEYS.TASKS);
  return tasksData ? JSON.parse(tasksData) : [];
};

export const generateTaskId = () => {
  return `TASK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};