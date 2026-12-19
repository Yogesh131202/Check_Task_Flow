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

Q11. What is the difference between union (|) and intersection (&) types?
=> • Union (|): Represents an "OR" relationship. A value can be any one of the specified types (e.g., string | number).
• Intersection (&): Represents an "AND" relationship. It combines multiple types into one, requiring the value to have all properties from every combined type.

Q12. What is type narrowing in TypeScript?
=> It is the process of refining a broad type (like a union) into a more specific type within a conditional block. Using checks like typeof, in, or instanceof, TypeScript automatically knows which specific type is active so you can safely access its properties without compiler errors.

Q13. What is the purpose of the in operator?
=> It acts as a type guard to check whether a specific property name exists on an object at runtime. In a union of object types, checking "permissions" in user narrows the type down to only the object types that contain that property.

Q14. What is a discriminated union?
=> It is a union of object types that all share a common, literal property (called a discriminant, such as status: "success" "|" "error"). Checking the value of that shared property tells TypeScript exactly which object shape you are dealing with.

Q15. Why are discriminated unions useful when handling API responses?
=> They enforce strict type safety and prevent impossible states. For example, TypeScript won't let you accidentally access response.data on a failed request or response.errorMessage on a successful one—it forces you to check the status property first and guarantees autocomplete for the exact payload of each state.