
const ALLOWED_STATUSES = new Set(["pending", "in-progress", "completed"]);
const ALLOWED_PRIORITIES = new Set(["low", "medium", "high"]);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cloneTask = (task) => ({ ...task });

export function createTaskManager(seedTasks = []) {

 let tasks = seedTasks.map(cloneTask);
let nextId =
  tasks.reduce((max, task) => (task.id > max ? task.id : max), 0) + 1;

const generateId = () => {
  const id = nextId;
  nextId += 1;
  return id;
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
    if (!Number.isFinite(estimatedHours) || estimatedHours < 0) {
  throw new Error("estimatedHours must be a finite non-negative number.");
}

const newTask = {
  id: generateId(),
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
  if (typeof id !== "number" || !Number.isFinite(id)) {
    throw new Error("Task id must be a finite number.");
  }
  if (updates === null || typeof updates !== "object" || Array.isArray(updates)) {
    throw new Error("Updates must be a non-null object.");
  }

  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return null;
  }

  const current = tasks[index];

  let nextTitle = current.title;
  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || updates.title.trim().length === 0) {
      throw new Error("Task title must be a non-empty string.");
    }
    nextTitle = updates.title.trim();
  }

  let nextStatus = current.status;
  if (updates.status !== undefined) {
    if (typeof updates.status !== "string" || !ALLOWED_STATUSES.has(updates.status)) {
      throw new Error(`Invalid status: ${updates.status}`);
    }
    nextStatus = updates.status;
  }

  let nextPriority = current.priority;
  if (updates.priority !== undefined) {
    if (typeof updates.priority !== "string" || !ALLOWED_PRIORITIES.has(updates.priority)) {
      throw new Error(`Invalid priority: ${updates.priority}`);
    }
    nextPriority = updates.priority;
  }

  let nextHours = current.estimatedHours;
  if (updates.estimatedHours !== undefined) {
    if (!Number.isFinite(updates.estimatedHours) || updates.estimatedHours < 0) {
      throw new Error("estimatedHours must be a finite non-negative number.");
    }
    nextHours = updates.estimatedHours;
  }

  const updatedTask = {
    ...current,
    title: nextTitle,
    status: nextStatus,
    priority: nextPriority,
    estimatedHours: nextHours,
    id: current.id,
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
