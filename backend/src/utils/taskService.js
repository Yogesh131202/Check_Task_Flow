const createTaskIdGenerator = () => {
  let lastId = 0;
  return () => {
    lastId++;
    return lastId;
  };
};

const getTaskId = createTaskIdGenerator();

const fetchTasks = (shouldFail = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Failed to fetch tasks from server"));
        return;
      }

      const tasks = [
        { id: getTaskId(), title: "Learn JavaScript", status: "pending" },
        { id: getTaskId(), title: "Understand Promises", status: "in-progress" },
        { id: getTaskId(), title: "Build TaskFlow", status: "completed" },
      ];
      resolve(tasks);
    }, 1000);
  });
};

const createTask = (title) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cleanTitle = typeof title === "string" ? title.trim() : "";

      if (!cleanTitle) {
        reject(new Error("Task title is required and cannot be empty"));
        return;
      }

      resolve({
        id: getTaskId(),
        title: cleanTitle,
        status: "pending",
      });
    }, 500);
  });
};

const getTaskSummary = async (shouldFail = false) => {
  try {
    const tasks = await fetchTasks(shouldFail);

    return tasks.reduce(
      (summary, task) => {
        summary.total += 1;
        if (task.status === "pending") summary.pending += 1;
        else if (task.status === "in-progress") summary.inProgress += 1;
        else if (task.status === "completed") summary.completed += 1;
        return summary;
      },
      { total: 0, pending: 0, inProgress: 0, completed: 0 }
    );
  } catch (error) {
    console.error("Error generating task summary:", error.message);
    return { total: 0, pending: 0, inProgress: 0, completed: 0, error: error.message };
  }
};


module.exports = {
  fetchTasks,
  createTask,
  getTaskSummary,
};
