import { createTaskIdGenerator } from "../../learning/javascript-practice/taskId";
import initialTasks from "./data/initialTasks";
import { createTaskManager } from "./services/taskManager.js";

const generateTaskId =createTaskIdGenerator();

async function runTaskFlowDemo() {
  const manager = createTaskManager(initialTasks);

  const fetchedTasks = await manager.fetchTasks();
  console.log("2. Fetched tasks:", fetchedTasks);

  const createdTask = await manager.createTask("Review pull requests", "high", 2);
  console.log("3. Created task:", createdTask);

  try {
    await manager.createTask("   ", "low", 1);
  } catch (err) {
    console.log("Expected validation error caught:", err.message);
  }

  console.log("4. All tasks:", manager.getAllTasks());

  console.log("5. Pending tasks:", manager.getTasksByStatus("pending"));

  console.log("6. Search 'taskflow':", manager.searchTasks("taskflow"));

  console.log("7. Statistics before delete:", manager.getTaskStatistics());

  const deleted = manager.deleteTask(createdTask.id);
  console.log("8. Deleted created task?", deleted);
  console.log("8. Updated statistics:", manager.getTaskStatistics());
}

runTaskFlowDemo();

function App() {
  const addTask = () => {
    const task = {
      id: generateTaskId(),
      title: "Learn JavaScript",
      status: "pending",
    };

    console.log(task);
  };

  const manager = createTaskManager();
  console.log(initialTasks)

  return (
    <div>
      <h1>TaskFlow</h1>
      <button onClick={console.log(initialTasks)}>Add Task</button>
      <p>Current Tasks: {manager.getTasks().length}</p>
      <div>
        <button onClick={manager.addTask}>Create Task</button>
        <button onClick={manager.removeTask}>Remove Task</button>
        <button onClick={manager.getTasks}>Get Tasks</button>
      </div>
    </div>
  );
}

export default App;