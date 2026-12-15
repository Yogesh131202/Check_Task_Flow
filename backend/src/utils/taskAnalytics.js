const tasks = [
  { id: 1, title: "Learn JavaScript", status: "pending", priority: "high", hours: 3 },
  { id: 2, title: "Build TaskFlow", status: "completed", priority: "medium", hours: 5 },
  { id: 3, title: "Learn React", status: "pending", priority: "high", hours: 4 },
  { id: 4, title: "Learn Node.js", status: "in-progress", priority: "low", hours: 6 },
  { id: 5, title: "Practice DSA", status: "completed", priority: "high", hours: 2 },
  { id: 6, title: "Learn TypeScript", status: "pending", priority: "medium", hours: 3 },
];

const taskTitles = tasks.map((task) => task.title);

// const getTasksByStatus = tasks.filter(
//     (task) => 

// );

console.log(taskTitles);
