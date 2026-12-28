
// challenge 1
function calculateTaskCost(hours: number, hourlyRate: number): number {
  return hours * hourlyRate;
};

console.log("Task Cost = ", calculateTaskCost(5, 200)); 

type Task = {
    id: number;
    title: string;
    priority: string;
    estimatedHours?: number;
    completed?: boolean | undefined;
};



// challenge 2
let nextTaskId = 1;

function createTask(title: string , priority: string = "medium", estimatedHours: number = 1): Task {
    return {
        id: nextTaskId++,
        title,
        priority,
        estimatedHours
    };
}
createTask("Learn TypeScript");
createTask("Learn Javascript", "medium", 2);
createTask("Learn java", "high", 3);


// challenge 3
type taskfilter = (task: Task) => boolean;

function filterTasksstatus(tasks: Task[], filter: taskfilter): Task[] {
  return tasks.filter(filter);
}

function isHighPriority(task: Task): boolean {
  return task.priority === "high";
}

function isCompleted(task: Task): boolean {
  return Boolean(task.completed);
}

const sampleTasks: Task[] = [
  { id: 1, title: "Draft PRD", priority: "high", estimatedHours: 2, completed: false },
  { id: 2, title: "Fix login bug", priority: "medium", estimatedHours: 1, completed: true },
  { id: 3, title: "Ship release", priority: "high", estimatedHours: 3, completed: true },
];

const highPriorityTasks = filterTasksstatus(sampleTasks, isHighPriority);
const completedTasks = filterTasksstatus(sampleTasks, isCompleted);


// clallenge 4
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}

console.log(getFirstItem([1, 2, 3]));
console.log(getFirstItem(["a", "b", "c"]));
console.log(getFirstItem(["JAVA", "HIGH", 5]));
console.log(getFirstItem([]));


// challenge 5
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

const taskResponse: ApiResponse<Task[]> = {
  success: true,
  data: [
    { id: 1, title: "Learn TypeScript", priority: "high" },
    { id: 2, title: "Learn JavaScript", priority: "medium", estimatedHours: 3 },
    { id: 3, title: "Learn React", priority: "low" }
  ],
  message: "Tasks fetched successfully"
};

const userResponse: ApiResponse<string[]> = {
  success: true,
  data: ["Yogesh", "Rahul"],
  message: "Users fetched successfully"
};

const singleTaskResponse: ApiResponse<Task> = {
    success: true,
    data: {
        id: 4,
        title: "Learn Node.js",
        priority: "high",
        estimatedHours: 4
    },
    message: "Task fetched successfully"
};

console.log("ans ", taskResponse);
console.log("ans ", userResponse);
console.log("ans ", singleTaskResponse);


// challenge 6
function getItemById<T extends { id: number }>(
    items: T[],
    id: number
): T | undefined {
    return items.find((item) => item.id === id);
}

const tasks: Task[] = [
    { id: 1, title: "Learn TypeScript", priority: "high" },
    { id: 2, title: "Learn React", priority: "medium" }
];

const task = getItemById(tasks, 2);

console.log(task);

type User = {
    id: number;
    name: string;
    email: string;
};

const users: User[] = [
    { id: 1, name: "Yogesh", email: "yogesh@gmail.com" },
    { id: 2, name: "Rahul", email: "rahul@gmail.com" }
];

const user = getItemById(users, 1);

console.log(user);

const result = getItemById(tasks, 100);

console.log(result); 