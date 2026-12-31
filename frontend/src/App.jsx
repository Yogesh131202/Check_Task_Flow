
import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { TaskStats } from "./components/TaskStats";
import { TaskList } from "./components/TaskList";
import { TaskTimer } from "./components/TaskTimer";
import { TaskForm } from "./components/TaskForm";
import { fetchTasks } from "./services/mockTaskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async (isCancelled = () => false) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchTasks();
      if (!isCancelled()) {
        setTasks(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      if (!isCancelled()) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    } finally {
      if (!isCancelled()) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadTasks(() => cancelled);

    return () => {
      cancelled = true;
    };
  }, [loadTasks]);

  const addTask = (taskData) => {
    const newTask = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      ...taskData,
      status: "pending",
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleCompleteTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: "completed" } : task,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <TaskTimer />

          <button
            type="button"
            onClick={() => loadTasks()}
            disabled={loading}
            className="rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        <div className="mb-6">
          <TaskForm onAddTask={addTask} />
        </div>

        {loading ? (
          <p className="rounded-lg border border-neutral-800 bg-neutral-950 p-6 text-sm text-neutral-300">
            Loading tasks...
          </p>
        ) : error ? (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-300">
            {error}
          </div>
        ) : tasks.length === 0 ? (
          <p className="rounded-lg border border-neutral-800 bg-neutral-950 p-6 text-sm text-neutral-400">
            No tasks found
          </p>
        ) : (
          <div className="space-y-6">
            <TaskStats tasks={tasks} />
            <TaskList tasks={tasks} onCompleteTask={handleCompleteTask} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

