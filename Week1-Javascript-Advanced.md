--------------------------------------- Week 1 Javascript Advanced ----------------------------------------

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


# JavaScript Interview Cheat Sheet — Week 1

## 1. Closures and Lexical Scope

### Lexical Scope
JavaScript determines variable accessibility based on where functions and blocks are written in the source code.

An inner function can access variables from its outer scope.

### Closure
A closure is created when a function remembers and retains access to variables from its outer lexical environment, even after the outer function has finished executing.

### Example

```js
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

### How does it work?
- `createCounter()` creates a local variable `count`.
- It returns an inner function.
- The inner function retains access to `count`.
- The outer function finishes, but its lexical environment remains accessible through the closure.

### Real-world uses
1. Data privacy and encapsulation.
2. Function factories.
3. Maintaining state.
4. Event handlers and callbacks.
5. Memoization.

### Interview question
**How do closures help with data privacy?**

Closures allow functions to access private variables without exposing those variables directly to external code.

### Important distinction
- Lexical scope: determines where variables can be accessed.
- Closure: preserves access to an outer lexical environment.

---

## 2. Hoisting and Execution Context

### What is hoisting?
Hoisting is JavaScript's behavior of processing declarations during execution-context creation before executing the code.

Declarations are not physically moved to the top of the source code.

### Example: var

```js
console.log(task); // undefined

var task = "Learn React";

console.log(task); // Learn React
```

Conceptually:

```js
var task;

console.log(task);

task = "Learn React";

console.log(task);
```

### let and const — Temporal Dead Zone (TDZ)

```js
console.log(task); // ReferenceError

let task = "Learn React";
```

`let` and `const` declarations are processed during scope creation, but cannot be accessed before their declaration is initialized.

This period is called the Temporal Dead Zone.

### Declaration comparison

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Yes | No | No |
| Reassignment | Yes | Yes | No |
| TDZ | No | Yes | Yes |
| Initial value | undefined | Uninitialized | Uninitialized |

### Function declaration vs function expression

```js
// Function declaration
greet(); // Works

function greet() {
  console.log("Hello");
}
```

```js
// Function expression
greet(); // TypeError

var greet = function () {
  console.log("Hello");
};
```

The `var` binding exists, but its value is initially `undefined`, so it cannot be called as a function.

With `let` or `const`, accessing it before initialization causes a ReferenceError.

### Execution Context

An execution context is the environment in which JavaScript code executes.

Main types:
1. Global Execution Context.
2. Function Execution Context.
3. Eval Execution Context (legacy/special-purpose).

### Two conceptual phases
1. Memory creation: declarations and bindings are established.
2. Execution: statements execute and values are assigned.

### Call Stack
The call stack tracks function execution.

It follows LIFO: Last In, First Out.

---

## 3. Promises and Async/Await

### What is asynchronous JavaScript?
Asynchronous programming allows operations such as network requests and timers to complete without requiring the current JavaScript execution to wait synchronously.

### What is a Promise?
A Promise represents the eventual completion or failure of an asynchronous operation.

### Three Promise states

1. Pending — initial state.
2. Fulfilled — operation completed successfully.
3. Rejected — operation failed.

A settled Promise is either fulfilled or rejected.

### Promise example

```js
const fetchTasks = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(["Learn JS", "Learn React"]);
    }, 1000);
  });
};

fetchTasks()
  .then((tasks) => console.log(tasks))
  .catch((error) => console.error(error))
  .finally(() => console.log("Finished"));
```

### Promise methods

| Method | Purpose |
|---|---|
| then() | Handles fulfillment |
| catch() | Handles rejection |
| finally() | Runs after settlement |

### async/await

`async` makes a function return a Promise.

`await` pauses the surrounding async function until the awaited Promise settles, then resumes its execution.

```js
async function getTasks() {
  try {
    const tasks = await fetchTasks();
    return tasks;
  } catch (error) {
    console.error(error);
  }
}
```

### Important differences

| Promise chaining | async/await |
|---|---|
| Uses then() and catch() | Uses await and try/catch |
| Chain-based syntax | Sequential-looking syntax |
| Useful for chaining | Often easier to read |

Both use Promises internally.

### Promise.all()

Runs multiple already-started Promise operations concurrently and resolves when all fulfill.

```js
const results = await Promise.all([
  fetchTasks(),
  createTask("Learn React")
]);
```

If one rejects, the returned Promise rejects. Other operations are not automatically cancelled.

### Promise.allSettled()

Waits until all Promises settle, whether fulfilled or rejected.

```js
const results = await Promise.allSettled([
  fetchTasks(),
  createTask("Learn React")
]);
```

### Promise comparison

| Method | Behaviour |
|---|---|
| Promise.all() | Rejects if any input rejects |
| Promise.allSettled() | Waits for all outcomes |
| Promise.race() | Settles with the first settled input |
| Promise.any() | Fulfills with the first fulfilled input; rejects if all reject |

### Interview question
**Does await block the main thread?**

No. It suspends the current async function and allows JavaScript to process other work. Its continuation resumes later through Promise-job scheduling.

---

## 4. JavaScript Event Loop

### Main components

1. Call Stack — executes synchronous JavaScript.
2. Runtime APIs — handle timers, networking and other asynchronous operations.
3. Microtask queue — handles Promise reactions and other microtasks.
4. Task queues — handle timers, events and other scheduled tasks.
5. Event Loop — coordinates execution.

### Microtasks
Examples:
- Promise then/catch/finally callbacks.
- await continuations.
- queueMicrotask().

### Tasks (often called macrotasks)
Examples:
- setTimeout().
- setInterval().
- Browser event callbacks.

### Execution priority

A simplified browser model:

1. Execute synchronous code.
2. Drain the microtask queue.
3. Perform rendering when appropriate.
4. Process another task.
5. Repeat.

Microtasks created while draining the queue are also processed before the next task.

### Example

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

Output:

```text
A
D
C
B
```

### Why does C execute before B?
Promise callbacks are microtasks. Timer callbacks are tasks. Microtasks are drained before the next task is processed.

### Important interview point
setTimeout(callback, 0) does not mean immediate execution. It schedules a callback for a future task after its delay and scheduling constraints.

Note: Node.js has its own event-loop phases and scheduling details, including setImmediate() and process.nextTick().

---

## 5. this Keyword

### What is this?
`this` refers to the value determined by how a regular function is called.

### Object method

```js
const user = {
  name: "Yogesh",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // Yogesh
```

### Regular function

```js
function showName() {
  console.log(this);
}
```

In strict mode, a standalone regular function has `this === undefined`.

In a non-strict browser script, it generally defaults to the global object.

### Arrow function

Arrow functions do not have their own `this`. They inherit it lexically from the surrounding scope.

```js
const user = {
  name: "Yogesh",

  greet() {
    const inner = () => {
      console.log(this.name);
    };

    inner();
  }
};

user.greet(); // Yogesh
```

### Important comparison

| Regular function | Arrow function |
|---|---|
| Has its own this | No own this |
| Depends on invocation | Inherits lexical this |
| Can be a constructor | Cannot be a constructor |
| Has arguments object | No own arguments object |

### Common interview trap

```js
const user = {
  name: "Yogesh",

  greet() {
    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

user.greet();
```

In strict mode, accessing `this.name` inside `inner()` throws a TypeError because `this` is undefined.

---

## 6. call(), apply() and bind()

These methods allow explicit control over the this value of regular functions.

### call()

Invokes a function immediately with individually supplied arguments.

```js
function greet(role) {
  console.log(`${this.name} is a ${role}`);
}

const user = { name: "Yogesh" };

greet.call(user, "Developer");
// Yogesh is a Developer
```

### apply()

Invokes a function immediately with arguments supplied as an array (or array-like value).

```js
greet.apply(user, ["Developer"]);
```

### bind()

Returns a new function with a bound this value and optional preset arguments. It does not invoke the function immediately.

```js
const boundGreet = greet.bind(user, "Developer");

boundGreet();
```

### Comparison

| Method | Executes immediately? | Arguments |
|---|---|---|
| call() | Yes | Individually |
| apply() | Yes | Array or array-like |
| bind() | No | Individually |

### Important point
call(), apply() and bind() cannot change the lexical this of an arrow function.

---

## 7. map(), filter() and reduce()

### map()
Transforms each array element and returns a new array of the same length.

```js
const titles = tasks.map((task) => task.title);
```

Use when you need to transform data.

### filter()
Returns a new array containing elements that satisfy a condition.

```js
const pendingTasks = tasks.filter(
  (task) => task.status === "pending"
);
```

Use when you need to select data.

### reduce()
Processes array elements and combines them into one accumulated result.

```js
const totalHours = tasks.reduce(
  (total, task) => total + task.estimatedHours,
  0
);
```

Use when you need aggregation or a single accumulated result.

### Comparison

| Method | Purpose | Return |
|---|---|---|
| map() | Transform | New array |
| filter() | Select | New array |
| reduce() | Accumulate | Any value |

### map() vs forEach()

- map() returns a new array containing transformed values.
- forEach() executes a callback for each element and returns undefined.

### Important: Shallow copy

```js
const filteredTasks = tasks.filter(
  (task) => task.status === "pending"
);

filteredTasks[0].title = "Updated";
```

The original task object is also modified because filter() creates a new array but retains references to the original objects.

### Safer shallow copying

```js
const updatedTasks = tasks
  .filter((task) => task.status === "pending")
  .map((task) => ({
    ...task,
    status: "in-progress"
  }));
```

The new array contains new top-level task objects. Nested objects are still shared.

### reduce() without initial value
The first array element becomes the initial accumulator, and iteration begins with the second element.

An empty array without an initial value throws a TypeError.

Prefer providing an initial value for predictable aggregation.

---

## 8. TaskFlow — Concepts in a Real Project

| JavaScript concept | TaskFlow implementation |
|---|---|
| Closures | Private task storage |
| Lexical scope | Access to private tasks |
| Hoisting | Understanding declaration initialization |
| Execution context | Function execution and call stack |
| Promises | Asynchronous task operations |
| async/await | Fetch and create tasks |
| Event loop | Timer and Promise scheduling |
| this | Object method invocation |
| call/apply/bind | Explicit function context |
| map() | Get task titles and clone objects |
| filter() | Search and filter tasks |
| reduce() | Dashboard statistics |

---

## 9. Frequently Asked Interview Questions

1. What is a closure?
2. What is lexical scope?
3. What is the difference between var, let and const?
4. What is hoisting?
5. What is the Temporal Dead Zone?
6. What is an execution context?
7. What is the call stack?
8. What is a Promise?
9. What are the three Promise states?
10. What is the difference between Promise.all() and Promise.allSettled()?
11. What is the difference between async/await and then/catch?
12. Does await block the main thread?
13. What is the JavaScript event loop?
14. What is the difference between microtasks and tasks?
15. What is the difference between setTimeout() and Promise.then()?
16. How does this work in regular and arrow functions?
17. What is the difference between call(), apply() and bind()?
18. What is the difference between map(), filter() and reduce()?
19. What is shallow copying?
20. Why should React state be updated immutably?

---

## 10. Last-Minute Revision

Remember these important points:

- Closure = Function + remembered lexical environment.
- Hoisting = Declaration processing during scope setup, not physical code movement.
- TDZ = Accessing let/const before initialization causes ReferenceError.
- Promise = Represents an eventual asynchronous outcome.
- async = Always returns a Promise.
- await = Suspends the surrounding async function, not the main thread.
- Microtasks = Drained before the next task.
- Event loop = Coordinates synchronous execution and scheduled work.
- this = Depends on invocation for regular functions.
- Arrow function = Lexical this.
- call = Individual arguments.
- apply = Array or array-like arguments.
- bind = Returns a new bound function.
- map = Transform.
- filter = Select.
- reduce = Accumulate.
- Spread syntax = Shallow copy, not deep copy.

**Interview strategy:** Explain the definition, demonstrate a small code example, describe the output, and finish with one practical use case. This makes your answers more convincing than memorized definitions.

