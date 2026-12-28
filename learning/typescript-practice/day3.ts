

// challenge 1
let taskIdentifier: number | string;

taskIdentifier= 20;
taskIdentifier= "test";
// taskIdentifier= true;

// challenge 2
type TaskStatus = "pending" | "in-progress" | "completed";

type TaskPriority = "low" | "medium" | "high";

let value1: TaskStatus = "completed";
let value2: TaskPriority = "high";
// let value2: TaskStatus = "reject";



// challenge 3
type taskDetails = {
    id: number,
    title: string,
    status: TaskStatus
}

type taskAudit = {
    createBy: String,
    createdAt: Date
}

type FullStack =  taskDetails & taskAudit;

const tasks: FullStack = {
     id: 1,
     title: "TEST",
     status: "completed",
     createBy: "Test",
     createdAt: new Date()
}

console.log(tasks);

// challenge 4
function formatTaskIdentifier(id: number | string): string {

    if(typeof id === "number"){
        return id.toFixed(0);
    }

    return id.toUpperCase();
}
console.log("ANS = ", formatTaskIdentifier(20));
console.log("ANS = ", formatTaskIdentifier("TEST"));
// console.log("ANS = ", formatTaskIdentifier(true));


// challenge 5 

type AdminUser = {
  name: string;
  permissions: string[];
};

type RegularUser = {
  name: string;
  department: string;
};


function getUserInformation(user: AdminUser | RegularUser): string {
     if ("permissions" in user) {
    return user.permissions.join(", ");
  }

  return user.department;
}

const admin: AdminUser = {
  name: "Alice",
  permissions: ["read", "write", "delete"],
};

const employee: RegularUser = {
  name: "Bob",
  department: "Engineering",
};

console.log(getUserInformation(admin));
console.log(getUserInformation(employee));


// challenge 6

type TaskResponse =
  | {
      status: "success";
      data: taskDetails[];
    }
  | {
      status: "error";
      message: string;
    };

function handleTaskResponse(response: TaskResponse ) {
  if (response.status === "success") {
    console.log(response.data);
  } else {
    console.log(response.message);
  }
}

const successResponse: TaskResponse = {
  status: "success",
  data: [
    { id: 1, title: "Fix TypeScript bug", status: "completed" },
    { id: 2, title: "Test Challenge 6", status: "in-progress" },
  ],
};

const errorResponse: TaskResponse = {
  status: "error",
  message: "Failed to fetch tasks from the server.",
};

handleTaskResponse(successResponse);

