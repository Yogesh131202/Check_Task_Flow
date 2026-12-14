Q1: Why does the tasks variable remain accessible even after createTaskManager() finishes execution?
=>  A closure is created when an inner function retains access to variables from its outer lexical environment. Even after     createTaskManager() finishes execution, the returned methods still reference the lexical environment containing tasks. Therefore, tasks remains accessible through those methods || The returned methods form closures over the lexical environment of createTaskManager. They retain access to the tasks variable even after the outer function returns, allowing us to maintain private state 

Q2: What would happen if we returned { tasks } instead of { addTask, getTasks, removeTask }?
=> Returning { tasks } breaks encapsulation because the caller gets a reference to the actual internal array

Q3: What is the difference between returning tasks and returning [...tasks]?
=> Both return an array, not a plain object, but they differ in array identity and top-level safety

Q4. What is an execution context in JavaScript?
=> An Execution Context (EC) is the environment in which JavaScript code is evaluated and executed.
   There are three important types:
   1. Global Execution Context (GEC)
   2. Function Execution Context (FEC)
   3. Eval Execution Context (less commonly encountered)

Q5. What is the difference between the memory creation phase and execution phase?
=> In memory creation phase JavaScript prepares bindings for declarations. and in execution phase JavaScript executes statements in order. Assigns values. Evaluates expressions. Executes function calls. Performs operations.

Q6. Is let hoisted? If yes, why does accessing it before declaration throw an error?
=> Yes, because it is hoisted without initialization, placing it in the Temporal Dead Zone (TDZ)

Q7. What is the Temporal Dead Zone?
=> TDZ is the period between entering a scope and the point where a let or const declaration is initialized. 

Q8. How does the JavaScript call stack work?
=> Javascript call stack work in LIFO order


Q9. Why does getTaskSummary() return a Promise even though you return a normal object inside it?
=> getTaskSummary uses the async keyword. In JavaScript, an async function always wraps its return value in a resolved Promise and turns any thrown error into a rejected Promise. Returning a plain object still gives callers a Promise, so you use await or .then() to get the object.

Q10. What happens if you remove await from const tasks = await fetchTasks()?
=> fetchTasks() returns a Promise right away instead of the task array. Without await:
tasks holds a pending Promise, not the array of tasks.
tasks.reduce(...) throws TypeError: tasks.reduce is not a function because Promise has no reduce() method.
The catch block catches that TypeError, logs it, and returns the fallback summary instead of counting tasks.

Q11. What is the difference between Promise.all() and Promise.allSettled()?
=> Both accept an iterable of Promises and return one Promise, but they handle rejections differently:
When all succeed: Promise.all() resolves with an array of values in input order. Promise.allSettled() resolves with an array of { status: "fulfilled", value } objects in input order.
When one or more reject: Promise.all() fails fast and rejects immediately with the first rejection reason. Promise.allSettled() waits for every Promise to finish and returns { status: "fulfilled", value } or { status: "rejected", reason } for each one.
When to use each: Use Promise.all() when all requests must succeed together (such as loading required page data). Use Promise.allSettled() for independent tasks where partial success is fine and you need every outcome (such as sending batch notifications).