
// CHALLENGE 1: DEFINE TYPES
type TaskStatus = "pending" | "in-progress" | "completed";

type TaskPriority = "low" | "medium" | "high";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignedTo: number;
  createdAt: Date;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface AdminUser extends User {
  role: "admin";
  permissions: string[];
}

interface RegularUser extends User {
  role: "user";
}


// Request types

interface CreateTaskRequest {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignedTo: number;
}

interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignedTo?: number;
}


// CHALLENGE 2: TASK MANAGER CLASS

class TaskManager {
  private tasks: Task[] = [];
  private nextId: number = 1;

  // Add task
  addTask(task: CreateTaskRequest): Task {
    const newTask: Task = {
      id: this.nextId++,
      title: task.title,
      description: task.description,
      status: task.status ?? "pending",
      priority: task.priority ?? "medium",
      assignedTo: task.assignedTo,
      createdAt: new Date()
    };

    this.tasks.push(newTask);

    return { ...newTask };
  }

  // Get task by ID
  getTaskById(id: number): Task | undefined {
    const task = this.tasks.find(task => task.id === id);

    return task ? { ...task } : undefined;
  }

  // Get all tasks
  getAllTasks(): Task[] {
    return this.tasks.map(task => ({ ...task }));
  }

  // Update task
  updateTask(
    id: number,
    data: UpdateTaskRequest
  ): Task | undefined {
    const task = this.tasks.find(task => task.id === id);

    if (!task) {
      return undefined;
    }

    Object.assign(task, data);

    return { ...task };
  }

  // Delete task
  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(task => task.id === id);

    if (index === -1) {
      return false;
    }

    this.tasks.splice(index, 1);

    return true;
  }


  // CHALLENGE 3: FILTERING AND SEARCHING

  // Filter by status
  filterByStatus(status: TaskStatus): Task[] {
    return this.tasks
      .filter(task => task.status === status)
      .map(task => ({ ...task }));
  }

  // Filter by priority
  filterByPriority(priority: TaskPriority): Task[] {
    return this.tasks
      .filter(task => task.priority === priority)
      .map(task => ({ ...task }));
  }

  // Search tasks (case-insensitive)
  searchTasks(keyword: string): Task[] {
    const searchKeyword = keyword.toLowerCase().trim();

    return this.tasks
      .filter(task =>
        task.title.toLowerCase().includes(searchKeyword) ||
        (task.description ?? "").toLowerCase().includes(searchKeyword)
      )
      .map(task => ({ ...task }));
  }

  // CHALLENGE 4: STATISTICS

  getStatistics(): TaskStatistics {
    return {
      total: this.tasks.length,

      pending: this.tasks.filter(
        task => task.status === "pending"
      ).length,

      inProgress: this.tasks.filter(
        task => task.status === "in-progress"
      ).length,

      completed: this.tasks.filter(
        task => task.status === "completed"
      ).length,

      highPriority: this.tasks.filter(
        task => task.priority === "high"
      ).length
    };
  }
}


// Statistics interface

interface TaskStatistics {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  highPriority: number;
}


// CHALLENGE 5: GENERICS AND TYPE GUARDS

// Generic function
function getItemById<T extends { id: number }>(
  items: T[],
  id: number
): T | undefined {
  return items.find(item => item.id === id);
}


// Custom type guard
function isAdmin(user: User): user is AdminUser {
  return "role" in user &&
    user.role === "admin" &&
    "permissions" in user;
}

// CHALLENGE 6: TESTING

const manager = new TaskManager();

console.log("\n========== ADD TASKS ==========");

const task1 = manager.addTask({
  title: "Learn TypeScript",
  description: "Practice interfaces and classes",
  priority: "high",
  assignedTo: 1
});

const task2 = manager.addTask({
  title: "Build TaskManager",
  description: "Implement CRUD operations",
  status: "in-progress",
  priority: "medium",
  assignedTo: 1
});

const task3 = manager.addTask({
  title: "Prepare Interview",
  description: "Revise TypeScript concepts",
  status: "completed",
  priority: "high",
  assignedTo: 2
});

const task4 = manager.addTask({
  title: "Learn Generics",
  description: "Understand generic functions",
  priority: "low",
  assignedTo: 1
});

console.log("Added Tasks:", manager.getAllTasks());


// Get task by ID

console.log("\n========== GET TASK ==========");

console.log("Task 1:", manager.getTaskById(1));
console.log("Nonexistent:", manager.getTaskById(100));


// Update existing task

console.log("\n========== UPDATE TASK ==========");

console.log(
  "Updated Task:",
  manager.updateTask(1, {
    title: "Advanced TypeScript",
    status: "in-progress"
  })
);


// Update nonexistent task

console.log(
  "Update Missing Task:",
  manager.updateTask(100, {
    title: "Does not exist"
  })
);


// Delete existing task

console.log("\n========== DELETE TASK ==========");

console.log("Delete Task 4:", manager.deleteTask(4));


// Delete nonexistent task

console.log("Delete Missing Task:", manager.deleteTask(100));


// Filtering by status

console.log("\n========== FILTERING ==========");

console.log(
  "Pending Tasks:",
  manager.filterByStatus("pending")
);

console.log(
  "In Progress Tasks:",
  manager.filterByStatus("in-progress")
);

console.log(
  "Completed Tasks:",
  manager.filterByStatus("completed")
);


// Filtering by priority

console.log(
  "High Priority Tasks:",
  manager.filterByPriority("high")
);


// Searching uppercase and lowercase

console.log("\n========== SEARCHING ==========");

console.log(
  "Lowercase Search:",
  manager.searchTasks("typescript")
);

console.log(
  "Uppercase Search:",
  manager.searchTasks("TYPESCRIPT")
);


// Statistics after modifications

console.log("\n========== STATISTICS ==========");

console.log(manager.getStatistics());


// ============================================
// GENERIC FUNCTION TEST
// ============================================

console.log("\n========== GENERICS ==========");

const users: User[] = [
  {
    id: 1,
    name: "Yogesh",
    email: "yogesh@example.com"
  },
  {
    id: 2,
    name: "Rahul",
    email: "rahul@example.com"
  }
];

console.log(
  "Find User:",
  getItemById(users, 1)
);

console.log(
  "Find Missing User:",
  getItemById(users, 100)
);


// ============================================
// TYPE GUARD TEST
// ============================================

console.log("\n========== TYPE GUARDS ==========");

const admin: AdminUser = {
  id: 101,
  name: "Admin",
  email: "admin@example.com",
  role: "admin",
  permissions: ["create", "update", "delete"]
};

const regularUser: RegularUser = {
  id: 102,
  name: "Regular User",
  email: "user@example.com",
  role: "user"
};

function checkUserRole(user: User): void {
  if (isAdmin(user)) {
    console.log(
      `${user.name} is Admin. Permissions:`,
      user.permissions
    );
  } else {
    console.log(`${user.name} is Regular User.`);
  }
}

checkUserRole(admin);
checkUserRole(regularUser);


