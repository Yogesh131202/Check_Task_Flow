--------------------------------------- Week 2 Typescript --------------------------------------------------

Q1. What is TypeScript, and how is it different from JavaScript?
=> Superset of JS adding static types, interfaces, and compile-time checks; compiles/transpiles to JS.
   TS catches bugs before runtime and improves IDE tooling; JS is what actually runs.

Q2. What is the difference between static typing and dynamic typing?
=> Static = earlier errors, stricter contracts; Dynamic = faster scripting, risk of runtime TypeError.

Q3. What is type inference?
=> TS automatically deduces a type from context (initial value, return statement, usage) without explicit annotations.
Example: let count = 10; is inferred as number.
Write less boilerplate; still annotate function boundaries, public APIs, and complex shapes.

Q4.What is the difference between any and unknown?
=> any: Turns off type checking; allows property access, calls, and assignment anywhere (unsafe).
unknown: Type-safe top type; accepts anything, but blocks operations until narrowed (typeof, instanceof, type guards).
Prefer unknown for external inputs (JSON.parse, API responses); avoid any.

Q5. What is the difference between void and never?
=> void: Function returns nothing meaningful (usually undefined at runtime); callers can still ignore/use the return value.
never: Value/state can never occur—functions that always throw, infinite loops, or exhaustive switch fallbacks.
void = finishes with no useful value; never = never normally returns.