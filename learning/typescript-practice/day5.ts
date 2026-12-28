interface Task {
  id: number;
  title: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  estimatedHours: number;
  description?: string;
}

// challenge 1
type updateTask = Partial<Task>;

const updatedTask: updateTask = {
  status: "in-progress",
};


type completeTask = Required<Task>;

const completedTask: completeTask = {
  id: 1,
  title: "Completed Task",
  status: "completed",
  priority: "high",
  estimatedHours: 5,
  description: "This is a completed task"
};

// challenge 2
type tasksummary = Pick<Task, "id" | "title" | "status">;

const taskSummary: tasksummary = {
  id: 1,
  title: "Summary Task",
  status: "pending"
};

type taskDetails = Omit<Task, "id">;

const taskDetails: taskDetails = {
  title: "Details Task",
  status: "pending",
  priority: "high",
  estimatedHours: 5,
  description: "test"
};

// challenge 3
type taskstatus = "pending" | "in-progress" | "completed";

type taskstatic = Record<taskstatus, number | string>;

const taskStatusMessages: taskstatic = {
    "pending": 1,
    "in-progress": 2,
    "completed": 3,
    // "completed": 3
};

// challenge 4
function getProperty<T, K extends keyof T>(
  obj: T,
  key: K
): T[K] {
  return obj[key];
}

console.log(getProperty(completedTask, "title"));
console.log(getProperty(completedTask, "priority"));
console.log(getProperty(completedTask, "estimatedHours"));  
// console.log(getProperty(completedTask, "task"));  

// challenge 5
const defaultTask = {
  id: 0,
  title: "Default Task",
  status: "pending",
  priority: "medium",
  estimatedHours: 1,
  description: "This is a default task"
};

type DefaultTask = typeof defaultTask;

const newTask: DefaultTask = {
  id: 1,
  title: "New Task",
  status: "pending",
  priority: "medium",
  estimatedHours: 1,
  description: "This is a new task"
};


// challenge 6
interface AdminUser {
  id: number;
  name: string;
  role: "admin" | "super-admin";
}

interface RegularUser {
  id: number;
  name: string;
  role: "user" | "guest";
}

type User = AdminUser | RegularUser;

function isAdminUser(user: User): user is AdminUser {
  return user.role === "admin" || user.role === "super-admin";
}

function displayUserRole(user: User): void {
 if (isAdminUser(user)) {
    console.log(`${user.name} is an AdminUser with role: ${user.role}`);
  } else {
    console.log(`${user.name} is a RegularUser with role: ${user.role}`);
  }
}

const adminUser: AdminUser = {
  id: 1,
  name: "Alice",
  role: "admin"
};

const regularUser: RegularUser = {
  id: 2,
  name: "Bob",
  role: "user"
};

displayUserRole(adminUser);
displayUserRole(regularUser);   