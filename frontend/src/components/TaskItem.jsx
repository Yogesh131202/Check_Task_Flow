const PRIORITY_STYLES = {
  high: "bg-red-500/15 text-red-300",
  medium: "bg-amber-500/15 text-amber-300",
  low: "bg-emerald-500/15 text-emerald-300",
};

const STATUS_STYLES = {
  completed: "bg-emerald-500/15 text-emerald-300",
  "in-progress": "bg-sky-500/15 text-sky-300",
  pending: "bg-neutral-800 text-neutral-300",
};

function TaskItem({ task , onCompleteTask }) {
  const isCompleted = task.status === "completed";

  return (
    <article className="flex items-center justify-between gap-4 rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-white">
      <div>
        <h3 className="text-base font-medium">{task.title}</h3>
        <p className="mt-0.5 text-xs text-neutral-400">
          Est. {task.estimatedHours}h
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs capitalize">
        <span
          className={`rounded px-2.5 py-1 ${
            PRIORITY_STYLES[task.priority] ?? "bg-neutral-800 text-neutral-300"
          }`}
        >
          {task.priority}
        </span>
        <span
          className={`rounded px-2.5 py-1 ${
            STATUS_STYLES[task.status] ?? "bg-neutral-800 text-neutral-300"
          }`}
        >
          {task.status}
        </span>
        {isCompleted ? (
          <span className="ml-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-medium text-emerald-300">
            Completed
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onCompleteTask?.(task.id)}
            className="ml-1 rounded bg-white px-3 py-1.5 font-medium text-black transition hover:bg-neutral-200"
          >
            Complete
          </button>
        )}
      </div>
    </article>
  );
}

export { TaskItem };
