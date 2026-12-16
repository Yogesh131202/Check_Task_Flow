
const ALLOWED_STATUSES = new Set(["pending", "in-progress", "completed"]);
const ALLOWED_PRIORITIES = new Set(["low", "medium", "high"]);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cloneTask = (task) => ({ ...task });

export function createTaskManager(seedTasks = []) {
 
  let tasks = seedTasks.map(cloneTask);

  const getNextId = () => {
    if (tasks.length === 0) return 1;
    const maxId = tasks.reduce((max, task) => (task.id > max ? task.id : max), 0);
    return maxId + 1;
  };

  const addTask = ({ title, status = "pending", priority = "medium", estimatedHours = 1 }) => {
    if (typeof title !== "string" || title.trim().length === 0) {
      throw new Error("Task title must be a non-empty string.");
    }
    if (!ALLOWED_STATUSES.has(status)) {
      throw new Error(`Invalid status: ${status}`);
    }
    if (!ALLOWED_PRIORITIES.has(priority)) {
      throw new Error(`Invalid priority: ${priority}`);
    }
    if (typeof estimatedHours !== "number" || Number.isNaN(estimatedHours) || estimatedHours < 0) {
      throw new Error("estimatedHours must be a non-negative number.");
    }

    const newTask = {
      id: getNextId(),
      title: title.trim(),
      status,
      priority,
      estimatedHours,
    };

    tasks = [...tasks, newTask];
    return cloneTask(newTask);
  };

  const getAllTasks = () => tasks.map(cloneTask);

  const updateTask = (id, updates) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      return null;
    }

    const current = tasks[index];
    const nextTitle =
      updates.title !== undefined ? updates.title.trim() : current.title;
    if (!nextTitle) {
      throw new Error("Task title cannot be empty.");
    }

    const nextStatus = updates.status !== undefined ? updates.status : current.status;
    if (!ALLOWED_STATUSES.has(nextStatus)) {
      throw new Error(`Invalid status: ${nextStatus}`);
    }

    const nextPriority =
      updates.priority !== undefined ? updates.priority : current.priority;
    if (!ALLOWED_PRIORITIES.has(nextPriority)) {
      throw new Error(`Invalid priority: ${nextPriority}`);
    }

    const nextHours =
      updates.estimatedHours !== undefined
        ? updates.estimatedHours
        : current.estimatedHours;
    if (typeof nextHours !== "number" || Number.isNaN(nextHours) || nextHours < 0) {
      throw new Error("estimatedHours must be a non-negative number.");
    }

    const updatedTask = {
      ...current,
      title: nextTitle,
      status: nextStatus,
      priority: nextPriority,
      estimatedHours: nextHours,
      id: current.id, // Prevent accidental ID overwrite
    };

    tasks = tasks.map((task) => (task.id === id ? updatedTask : task));
    return cloneTask(updatedTask);
  };

  const deleteTask = (id) => {
    const exists = tasks.some((task) => task.id === id);
    if (!exists) {
      return false;
    }

    tasks = tasks.filter((task) => task.id !== id);
    return true;
  };

  const getTasksByStatus = (status) =>
    tasks.filter((task) => task.status === status).map(cloneTask);

  const getTasksByPriority = (priority) =>
    tasks.filter((task) => task.priority === priority).map(cloneTask);

  const searchTasks = (keyword) => {
    const normalized = String(keyword ?? "").trim().toLowerCase();
    if (!normalized) return tasks.map(cloneTask);

    return tasks
      .filter((task) => task.title.toLowerCase().includes(normalized))
      .map(cloneTask);
  };

  const getTaskStatistics = () =>
    tasks.reduce(
      (stats, task) => {
        stats.total += 1;
        stats.totalHours += task.estimatedHours;

        if (task.status === "pending") stats.pending += 1;
        else if (task.status === "in-progress") stats.inProgress += 1;
        else if (task.status === "completed") stats.completed += 1;

        if (task.priority === "high") stats.highPriority += 1;

        return stats;
      },
      {
        total: 0,
        pending: 0,
        completed: 0,
        inProgress: 0,
        totalHours: 0,
        highPriority: 0,
      }
    );

  async function fetchTasks() {
    await delay(1000);
    return getAllTasks();
  }

  async function createTask(title, priority = "medium", estimatedHours = 1) {
    await delay(500);
    if (typeof title !== "string" || title.trim().length === 0) {
      throw new Error("Cannot create task: title is required.");
    }
    return addTask({ title, priority, estimatedHours, status: "pending" });
  }

  return {
    addTask,
    getAllTasks,
    updateTask,
    deleteTask,
    getTasksByStatus,
    getTasksByPriority,
    searchTasks,
    getTaskStatistics,
    fetchTasks,
    createTask,
  };
}
