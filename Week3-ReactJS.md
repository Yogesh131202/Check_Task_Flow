Q1. What is React, and why do we use it?
=> React is an open-source JavaScript library for building user interfaces (UIs), especially interactive single-page applications. We use it because it lets you break complex interfaces into small, isolated pieces, updates the DOM efficiently when data changes, and has a huge ecosystem for web (and mobile via React Native) apps.

Q2. What is a component in React?
=> A component is a reusable, self-contained building block of a UI that returns what should appear on screen.

Q3. What is JSX?
=> JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside your React code. Under the hood, build tools compile it into regular React.createElement (or jsx) function calls, and curly braces {} let you embed JavaScript expressions like {task.title}.

Q4. What is the difference between functional and class components?
=> Functional components: Plain JavaScript functions that accept props and return JSX. Modern React uses Hooks (useState, useEffect, etc.) for state and lifecycle logic, making them shorter and easier to read.
Class components: ES6 classes extending React.Component with a render() method, this.state, and lifecycle methods (componentDidMount, componentDidUpdate). They are legacy for new code, though you will still see them in older codebases.

Q5. Why should component names start with a capital letter?
=> Capitalized (e.g., <TaskItem/>) compiles to a reference to your component function (TaskItem).
Lowercase (e.g., <div />, <header />) is treated as a standard HTML/SVG tag name string.

Q6. What is the benefit of component reusability?
=> Less duplication: Write UI and layout logic once (like TaskItem) instead of copy-pasting markup.
Easier maintenance: Fixing a bug or updating Tailwind styles in one component updates it everywhere it is used.
Consistency & speed: Keeps spacing, badges, and behavior uniform across the app while letting you assemble new screens faster.


Q7. What are props in React?
=> Props are read-only inputs passed from a parent component to a child component, like arguments to a function.

Q8. What is state in React?
=> State is data managed inside a component that can change over time in response to user actions or events.

Q9. What is the difference between props and state?
=> Ownership: Props are owned and passed in by the parent; state is owned and updated where it is declared.
Mutability: Components treat props as read-only; state is updated through setter functions (like setTasks).

Q10. Why should we not modify state directly?
=> Mutating state in place (for example, tasks[0].status = "completed") does not reliably trigger a re-render because the array/object reference stays the same. Always replace state immutably using a new array or object.

Q11. What is useState?
=> useState is a React Hook that declares a state variable and a setter function.

Q12. What is the purpose of passing a function through props?
=> It lets child components notify a parent component that something happened—enabling lifting state up and one-way data flow. In TaskFlow, App owns tasks, so passing onCompleteTask down to TaskItem lets a button click in the child update the parent's state.

Q13. What is the difference between onClick={handleClick} and onClick={handleClick()}?
=> onClick={handleClick}: Passes the function reference so React calls it later when the user clicks.
onClick={handleClick()}: Calls handleClick immediately during render and passes its return value to onClick (often undefined, or causing unintended state updates/loops).

Q14. What is a re-render in React?
=> A re-render is React calling your component function again to compute the next UI snapshot after a state update, a parent re-render, or a context change.

Q15. What are React Hooks?
 => React Hooks are built-in functions (starting with use) that let you use state, lifecycle behavior, context, and other React features inside functional components without writing class components.

Q16. What is the purpose of useEffect?
 => useEffect lets you run side effects after rendering—such as fetching API data, subscribing to events, updating the document title, or setting timers—and keeps those effects synchronized with state and props.

Q17. What is the difference between useState and useEffect?
 => useState stores and updates reactive component data (changing state triggers a re-render), while useEffect schedules side effects to run after a render finishes based on changes in its dependency array.

Q18. What happens when we don't provide a dependency array?
 => Omitting the dependency array me the effect runs after every render (initial mount plus every state or prop update), which can hurt performance or cause infinite loops if the effect updates state.

Q19. What is the difference between useEffect(() => {}, []) and useEffect(() => {})?
 => useEffect(() => {}, []) runs only once after the initial mount (and cle up on unmount), whereas useEffect(() => {}) runs after the initial mount and after every subsequent re-render.

Q20. What is a cleanup function in useEffect?
 => It is an optional function returned from useEffect that runs before the effect re-executes with new dependencies and when the component unmounts, used to clear timers, abort requests, or remove event listeners.

Q21. Why should we use functional state updates?
 => Passing prev => nextValue to a setter guarantees you compute the next state from the latest queued value rather than a stale closure, especially when multiple updates happen in the same batch or inside async callbacks.

Q22. Why should we not mutate arrays or objects directly in state?
 => React checks state changes by reference (Object.is); mutating an array or object in place keeps the same reference, so React may skip re-rendering, break undo/time-travel debugging, and cause subtle stale-UI bugs.

Q23. Why can't we make the useEffect callback itself async?
 => An async function always returns a Promise, whereas useEffect expects either undefined or a synchronous cleanup function—so you define and call an async helper inside the effect instead.

Q24. What is the purpose of loading and error states when fetching API data?
 => Loading state gives users immediate feedback (like spinners or skeletons) and prevents duplicate actions while the request is in flight; error state catches failures so you can show clear recovery options instead of a blank screen or crash.

 