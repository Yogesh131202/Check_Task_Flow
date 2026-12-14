import { fetchTasks, createTask, getTaskSummary } from "./utils/taskService.js";

async function runTests() {
  // 1. Successful fetch
  const tasks = await fetchTasks();
  console.log("1. Tasks:", tasks);

  // 2. Failed fetch
  try {
    await fetchTasks(true);
  } catch (err) {
    console.log("2. Expected fetch error:", err.message);
  }

  // 3. Successful task creation
  const newTask = await createTask("Learn async/await");
  console.log("3. Created task:", newTask);

  // 4. Invalid task creation
  try {
    await createTask("   ");
  } catch (err) {
    console.log("4. Expected create error:", err.message);
  }

  // 5. Successful summary
  console.log("5. Summary:", await getTaskSummary());

  // 6. Failed summary
  console.log("6. Summary on failure:", await getTaskSummary(true));
}

runTests();
