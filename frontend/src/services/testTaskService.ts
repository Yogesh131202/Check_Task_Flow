import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "./taskService";

async function testTaskService() {

  // Test 1: Get all tasks
  const tasks = await getAllTasks();
  console.log("All Tasks:", tasks);


  // Test 2: Get task by ID
  const task = await getTaskById(1);
  console.log("Single Task:", task);


  // Test 3: Create task
  const created = await createTask({
    title: "Learn React",
    status: "pending",
    priority: "high",
    estimatedHours: 3
  });

  console.log("Created:", created);


  // Test 4: Update task
  const updated = await updateTask(1, {
    priority: "low"
  });

  console.log("Updated:", updated);


  // Test 5: Delete task
  const deleted = await deleteTask(2);
  console.log("Deleted:", deleted);


  // Test 6: Test error handling
  const failed = await getTaskById(999);

  console.log("Failed request:", failed);

}

testTaskService();

// npx tsx src/services/testTaskService.ts