function Header() {
  return (
    <header className="w-full border-b border-neutral-800 bg-black px-2 py-3 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-xl font-semibold tracking-tight">TaskFlow</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Organize your daily tasks, track progress, and stay on top of priorities.
        </p>
      </div>
    </header>
  );
}


export  {Header};