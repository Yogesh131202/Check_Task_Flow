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

Q12. Call Stack and LIFO
=> The Call Stack is the execution tracker JavaScript uses to keep track of which function is currently running and which functions were called to get there. Each time a function is invoked, a stack frame (containing its local variables, arguments, and return point) is pushed onto the top of the stack; when the function returns, its frame is popped off. Because JavaScript has a single call stack, it runs one function frame at a time.
LIFO stands for Last-In, First-Out. The most recently pushed function frame is always the first one to finish  

Q13. Microtask Queue vs. Task Queue (Macrotask Queue)
=> Both are queues holding callbacks waiting to run on the call stack once the current synchronous execution finishes, but they serve different sources and have different priority rules in the event loop:
Feature	Microtask Queue	Task Queue (Macrotask Queue)
Typical sources	Promise .then/.catch/.finally, await continuations, queueMicrotask(), MutationObserver	setTimeout(), setInterval(), UI/DOM events (click, input), I/O callbacks
Drain behavior	Drained completely (including microtasks added while draining) before moving to the next macrotask	Typically one task is taken per event loop tick, then microtasks are checked again
Priority	Higher priority than pending macrotasks	Lower priority than the microtask queue

Q14. Why a Promise Callback Executes Before setTimeout()
=> When synchronous code finishes and the call stack becomes empty, the event loop checks the microtask queue before pulling from the task (macrotask) queue. Because .then() callbacks land in the microtask queue and setTimeout() callbacks land in the task queue, all queued Promise callbacks run first—even if setTimeout(..., 0) was called earlier in the code.

Q15. Does setTimeout(callback, 0) Execute Immediately?
=> No. Passing 0 only sets a minimum delay of 0 ms before the timer callback becomes eligible to enter the task queue. It still waits for:
The current synchronous code to finish and clear the call stack.
Any already-queued microtasks to finish draining.
Any earlier tasks already sitting in the task queue.
In addition, browsers enforce nesting/clamping rules (such as a 4 ms minimum delay once timers are nested past a certain depth), so 0 means "as soon as possible after current and microtask work," not "right now."

Q16. What Happens When a Promise Callback Schedules Another Promise Callback
=> When a .then() callback runs, it executes on the call stack. Any .then() or queueMicrotask() scheduled inside it is appended to the end of the microtask queue. The event loop keeps draining the microtask queue until it is completely empty—meaning chained or nested microtasks run before the next macrotask (setTimeout, DOM event, etc.) gets a turn on the call stack.


Q17. How is this determined in a regular JavaScript function?
=> this is determined by how the function is called not where the function is written

Q18. Why don't arrow functions have their own this?
=> Arrow function use lexical scoping for this to prevent unintended context loss in callbacks

Q19. What is the difference between call(), apply() and bind()?
=> call and apply execute immediately while bind not , argument format for all is individual coma seprated while for apply its array and for bind individual coma seprated, return type of call and apply is the function result while for bind new function with lock this

Q20. Can you change an arrow function's this using call()?
=> NO , Because of arrow function don't have there own this binding , call(), Apply(), bind() will completely ignore first argument you pass to them (it is standalone function call).

Q21. What happens to this when an object method is assigned to another variable and called independently?
=> it loses its connection to the original object and fall back to default bindings

Q22. What is the difference between map() and forEach()?
=> The primary difference is their return value and intended purpose: map() creates and returns a new array of transformed elements, while foreach() executes a function for each element for side effects and returns undefined

Q23. Does filter() create a deep copy or shallow copy?
=> filter create shallow copy of the original array

Q24. What happens if you call reduce() without an initial value?
=> Calling reduce() without an initial value on an empty array throws a TypeError.

Q25. Why should you avoid mutating React state directly?
=> React state should be treated as immutable. Mutating an existing object or array can preserve its reference, making state updates harder for React to detect correctly.

Q26. Can you chain filter(), map() and reduce()? Give a TaskFlow example.
=> Yes, you can chain them together because filter() and map() both return new arrays.
   const totalPendingHours = tasks
      .filter((task) => task.status === "pending")
      .map((task) => task.hours)
      .reduce((total, hours) => total + hours, 0);

Q27. How does a closure help protect the task manager's internal data?
=> The tasks array lives inside createTaskManager's lexical scope. Returned methods close over tasks, while external code has no reference to tasks itself, preventing accidental overwrites or bypassing validation.

Q28. Why should we return copies of task objects instead of the original objects?
=> Objects in JavaScript are passed and returned by reference. Returning { ...task } prevents a caller from doing task.status = "completed" directly on a returned object and corrupting internal state without going through updateTask().

Q29. What is the difference between Promise.all() and sequential await?
=> Sequential await runs Promises one after another, waiting for each to settle before starting the next (total time is roughly the sum of durations). Promise.all() starts independent Promises concurrently and resolves once all succeed (total time is roughly the longest single Promise), rejecting immediately if any rejects.

Q30. Why doesn't await block the JavaScript main thread?
=> await pauses execution of the surrounding async function and yields control back to the event loop so the main thread can handle other tasks (like timers, UI events, or other Promises). Once the awaited Promise settles, the continuation is queued to run.

Q31. Why is reduce() suitable for calculating dashboard statistics?
=> reduce() folds an entire array into a single summary object in one pass, keeping all metric updates co-located in one place without creating intermediate arrays or scanning the list multiple times.

