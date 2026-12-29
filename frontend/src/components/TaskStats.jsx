function TaskStats({ tasks = [] }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const inProgress = tasks.filter((task) => task.status === "in-progress").length;
  const pending = tasks.filter((task) => task.status === "pending").length;

  const stats = [
    { label: "Total", value: total },
    { label: "Pending", value: pending },
    { label: "In-Progress", value: inProgress },
    { label: "Completed", value: completed },
  ];

  return (
    <section className="mx-auto grid max-w-5xl grid-cols-4 gap-4 px-6 pt-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-white"
        >
          <p className="text-2xl font-semibold tabular-nums">{stat.value}</p>
          <p className="mt-1 text-sm text-neutral-400">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}


export  {TaskStats};