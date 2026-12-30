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
=> Props (short for properties) are read-only inputs passed from a parent component to a child component, like arguments to a function. In your TaskFlow app, passing tasks={tasks} into TaskList or task={task} into TaskItem uses props.

Q8. What is state in React?
=> State is data managed inside a component (or lifted to a shared parent) that can change over time in response to user actions or events. Changing state tells React to update the UI.

Q9. What is the difference between props and state?
=> Ownership: Props are owned and passed in by the parent; state is owned and updated where it is declared.
Mutability: Components treat props as read-only; state is updated through setter functions (like setTasks).
Purpose: Props configure or display data in child components; state tracks dynamic values like task completion, form inputs, or filters.

Q10. Why should we not modify state directly?
=> Mutating state in place (for example, tasks[0].status = "completed") does not reliably trigger a re-render because the array/object reference stays the same. It also breaks predictability, undo/history debugging, and React's assumptions about pure renders. Always replace state immutably using a new array or object.

Q11. What is useState?
=> useState is a React Hook that declares a state variable and a setter function: const [tasks, setTasks] = useState(initialTasks). On subsequent renders, it returns the current state value and the setter used to schedule updates.

Q12. What is the purpose of passing a function through props?
=> It lets child components notify a parent component that something happened—enabling lifting state up and one-way data flow. In TaskFlow, App owns tasks, so passing onCompleteTask down to TaskItem lets a button click in the child update the parent's state.

Q13. What is the difference between onClick={handleClick} and onClick={handleClick()}?
=> onClick={handleClick}: Passes the function reference so React calls it later when the user clicks.
onClick={handleClick()}: Calls handleClick immediately during render and passes its return value to onClick (often undefined, or causing unintended state updates/loops). If you need arguments, wrap it in an arrow function: onClick={() => onCompleteTask(task.id)}.

Q14. What is a re-render in React?
=> A re-render is React calling your component function again to compute the next UI snapshot after a state update, a parent re-render, or a context change. React then compares the new output with the previous DOM and applies only the necessary updates.