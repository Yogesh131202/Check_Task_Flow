import { TaskItem } from "./TaskItem";

function TaskList({ tasks = [] , onCompleteTask}) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-6">
      <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-neutral-400">
        Tasks
      </h2>
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onCompleteTask={onCompleteTask}/>
        ))}
      </div>
    </section>
  );
}

export {TaskList};
