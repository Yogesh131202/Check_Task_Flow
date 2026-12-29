import { Header } from "./components/Header";
import { TaskStats } from "./components/TaskStats";
import { TaskList } from "./components/TaskList";
import initialTasks from "./data/initialTasks";
import { useState } from "react";

function App() {

  const [tasks , setTasks]= useState(initialTasks);

  const handleCompleteTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: "completed" } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* TASK OF DAY 1 */}
      {/* <Header />
      <TaskStats tasks={initialTasks} />
      <TaskList tasks={initialTasks} /> */}

      {/* TASK DAY 2 */}
      <Header />
      <TaskStats tasks={tasks} />
      <TaskList tasks={tasks} onCompleteTask={handleCompleteTask} />
    </div>
  );
}

export default App;
