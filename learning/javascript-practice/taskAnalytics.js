const tasks = [
  { id: 1, title: "Learn JavaScript", status: "pending", priority: "high", hours: 3 },
  { id: 2, title: "Build TaskFlow", status: "completed", priority: "medium", hours: 5 },
  { id: 3, title: "Learn React", status: "pending", priority: "high", hours: 4 },
  { id: 4, title: "Learn Node.js", status: "in-progress", priority: "low", hours: 6 },
  { id: 5, title: "Practice DSA", status: "completed", priority: "high", hours: 2 },
  { id: 6, title: "Learn TypeScript", status: "pending", priority: "medium", hours: 3 },
];

// challange` 1
const taskTitles = tasks.map((task) => task.title);

console.log(taskTitles);

// challange 2
function pendingTasks(status) {
  return tasks.filter((task) => task.status === status);
}

console.log(pendingTasks("pending"));

// challange 3
  function getTaskStatistics(tasks) {
  return tasks.reduce(
    (stats, task) => {
      stats.total += 1;
      stats.totalHours += task.estimatedHours || 0;

      if (task.status === "pending") stats.pending += 1;
      else if (task.status === "completed") stats.completed += 1;
      else if (task.status === "in-progress") stats.inProgress += 1;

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
}


console.log(getTaskStatistics(tasks));

// challange 4

function gethighprioritypendingTasks() {
  const highPriorityPendingTasks = tasks.filter((task) => task.status === "pending" && task.priority === "high");
  return highPriorityPendingTasks.map((task) => ({id: task.id, title: task.title, hours: task.hours }));
}

console.log(gethighprioritypendingTasks());

// challange 5

function getTaskReport(tasks = []) {
  const titles = tasks.map((task) => task.title);

  const pendingTasks = tasks.filter((task) => task.status === "pending");

  const statistics = tasks.reduce(
    (stats, task) => {
      stats.total += 1;
      stats[task.status] = (stats[task.status] || 0) + 1;
      return stats;
    },
    { total: 0 }
  );

  return { titles, pendingTasks, statistics };
}
  

console.log(getTaskReport(tasks));