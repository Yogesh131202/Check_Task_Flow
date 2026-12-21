
// Type alias
type TaskStatus = "pending" | "in-progress" | "completed";

// BaseTask interface
interface BaseTask {
  id: number;
  title: string;
  status: TaskStatus;
  priority: string;
  estimatedHours: number;
  readonly createdAt: Date;
}

// Task extends BaseTask
interface Task extends BaseTask {
  createdBy: string;
}

// AdminTask extends Task
interface AdminTask extends Task {
  description?: string;
  isAdminTask: boolean;
}

// Initial Tasks
const initialTasks: Task[] = [
  {
    id: 1,
    title: "Learn JavaScript",
    status: "pending",
    priority: "high",
    estimatedHours: 3,
    createdAt: new Date("2026-12-15"),
    createdBy: "Yogesh"
  },
  {
    id: 2,
    title: "Build TaskFlow",
    status: "completed",
    priority: "medium",
    estimatedHours: 5,
    createdAt: new Date("2026-12-15"),
    createdBy: "Yogesh"
  },
  {
    id: 3,
    title: "Learn TypeScript",
    status: "in-progress",
    priority: "low",
    estimatedHours: 4,
    createdAt: new Date("2026-12-16"),
    createdBy: "Yogesh"
  },
  {
    id: 4,
    title: "Read Documentation",
    status: "completed",
    priority: "medium",
    estimatedHours: 2,
    createdAt: new Date("2026-12-17"),
    createdBy: "Yogesh"
  },
  {
    id: 5,
    title: "Live movement",
    status: "pending",
    priority: "high",
    estimatedHours: 6,
    createdAt: new Date("2026-12-18"),
    createdBy: "Yogesh"
  }
];

// Create AdminTask object
const adminTask: AdminTask = {
  id: 101,
  title: "Manage TaskFlow Users",
  status: "in-progress",
  priority: "high",
  estimatedHours: 5,
  createdAt: new Date("2026-12-19"),
  createdBy: "Admin",
  description: "Manage application users",
  isAdminTask: true
};

console.log("Admin Task:", adminTask);

// Test readonly property
// adminTask.createdAt = new Date("2026-12-20");

function getCompletedTasks(tasks: Task[]): Task[] {
  return tasks.filter(task => task.status === "completed");
}

console.log("Completed Tasks:", getCompletedTasks(initialTasks)); 
