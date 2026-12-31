import { useEffect, useState } from "react";

export function TaskTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-xs text-neutral-300 tabular-nums">
      Session timer:{" "}
      <span className="font-semibold text-white">{seconds}s</span>
    </div>
  );
}
