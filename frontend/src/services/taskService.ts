
// CHALLENGE 1: 

// TASK MODELS
export type TaskStatus =
  | "pending"
  | "in-progress"
  | "completed";

export type TaskPriority =
  | "low"
  | "medium"
  | "high";

// Task Interface
export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  estimatedHours?: number;
  createdAt: string;
  updatedAt: string;
}

// Create Request
export type CreateTaskRequest = Omit<
  Task,
  "id" | "createdAt" | "updatedAt"
>;

// Update Request
export type UpdateTaskRequest =
  Partial<CreateTaskRequest>;


//  CHALLENGE 2

// Generic API Response
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Success / Error Result
export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };



let tasks: Task[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Complete TypeScript fundamentals",
    status: "completed",
    priority: "high",
    estimatedHours: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Build TaskFlow",
    description: "Develop task management application",
    status: "in-progress",
    priority: "high",
    estimatedHours: 10,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];


//    CHALLENGE 4: 

// ERROR HANDLING
function handleApiError(error: unknown): string {

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "Something went wrong. Please try again.";
}


//  MOCK API RESPONSE

function mockResponse<T>(
  data: T,
  message: string
): ApiResponse<T> {

  return {
    success: true,
    data,
    message
  };
}


// REUSABLE API EXECUTOR

async function executeApi<T>(
  action: () => Promise<ApiResponse<T>>
): Promise<ApiResult<T>> {

  try {

    const response = await action();

    if (!response.success) {
      return {
        success: false,
        error: response.message
      };
    }

    return {
      success: true,
      data: response.data
    };

  } catch (error: unknown) {

    return {
      success: false,
      error: handleApiError(error)
    };

  }
}

// CHALLENGE 3: SERVICE FUNCTIONS

// 1. GET ALL TASKS
export async function getAllTasks():
  Promise<ApiResult<Task[]>> {

  return executeApi(async () => {

    return mockResponse(
      tasks.map(task => ({ ...task })),
      "Tasks fetched successfully"
    );

  });
}


// 2. GET TASK BY ID
export async function getTaskById(
  id: number
): Promise<ApiResult<Task>> {

  return executeApi(async () => {

    const task = tasks.find(task => task.id === id);

    if (!task) {
      throw new Error("Task not found");
    }

    return mockResponse(
      { ...task },
      "Task fetched successfully"
    );

  });
}


// 3. CREATE TASK
export async function createTask(
  taskData: CreateTaskRequest
): Promise<ApiResult<Task>> {

  return executeApi(async () => {

    const newTask: Task = {
      id: Math.max(0, ...tasks.map(task => task.id)) + 1,
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);

    return mockResponse(
      { ...newTask },
      "Task created successfully"
    );

  });
}


// 4. UPDATE TASK
export async function updateTask(
  id: number,
  taskData: UpdateTaskRequest
): Promise<ApiResult<Task>> {

  return executeApi(async () => {

    const index = tasks.findIndex(
      task => task.id === id
    );

    if (index === -1) {
      throw new Error("Task not found");
    }

    const updatedTask: Task = {
      ...tasks[index],
      ...taskData,
      updatedAt: new Date().toISOString()
    };

    tasks[index] = updatedTask;

    return mockResponse(
      { ...updatedTask },
      "Task updated successfully"
    );

  });
}


// 5. DELETE TASK
export async function deleteTask(
  id: number
): Promise<ApiResult<boolean>> {

  return executeApi(async () => {

    const index = tasks.findIndex(
      task => task.id === id
    );

    if (index === -1) {
      throw new Error("Task not found");
    }

    tasks.splice(index, 1);

    return mockResponse(
      true,
      "Task deleted successfully"
    );

  });
}


// challenge 5:

