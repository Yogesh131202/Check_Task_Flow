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