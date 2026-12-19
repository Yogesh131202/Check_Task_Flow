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
=> void represents the absence of a useful return value, whereas never represents a value that cannot occur because execution never completes normally.

Q6. Difference between interface and type.
=> 
What it can model -->	Object shapes, classes, callable/constructable signatures | Primitives, unions, intersections, tuples, mapped/conditional types, and objects
Declaration merging -->	Yes — redeclaring the same name merges fields |	No — duplicate declarations cause a compile error
Extending / combining -->	extends keyword	| & intersection (or extends in generics/constraints)

Q7. What does extends do?
=> extends creates a subtype relationship—inheriting members from a base type (or constraining a generic)

Q8. Difference between optional and readonly properties.
=> optional (?): The property may be omitted or undefined when constructing/passing an object. You can still mutate it later unless it's also readonly.
readonly: The property must be present (unless also ?), and once initialized, TypeScript blocks reassigning it.

Q9. Can interfaces be extended multiple times?
=> Yes. TypeScript supports multiple interface inheritance using comma-separated parents, and you can also write multiple separate interfaces that each extend the same base interface.

Q10. Can a type alias represent a union?
=> Yes—that is one of the main reasons to use a type alias instead of an interface