import { createTaskIdGenerator, createTaskManager } from "../../backend/src/utils/taskId";

const generateTaskId =createTaskIdGenerator();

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

  return (
    <div>
      <h1>TaskFlow</h1>
      <button onClick={addTask}>Add Task</button>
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