const MOCK_TASKS = [
  {
    id: 1,
    title: "Learn JavaScript",
    priority: "high",
    status: "pending",
    estimatedHours: 3,
  },
  {
    id: 2,
    title: "Build TaskFlow",
    priority: "medium",
    status: "completed",
    estimatedHours: 5,
  },
  {
    id: 3,
    title: "Learn TypeScript",
    priority: "low",
    status: "in-progress",
    estimatedHours: 4,
  },
  {
    id: 4,
    title: "Read Documentation",
    priority: "medium",
    status: "completed",
    estimatedHours: 2,
  },
];

export async function fetchTasks() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = false;

      if (shouldFail) {
        reject(new Error("Failed to fetch tasks from server."));
        return;
      }

      resolve(MOCK_TASKS.map((task) => ({ ...task })));
    }, 1500);
  });
}
