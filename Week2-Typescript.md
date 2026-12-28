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
What it can model --> Object shapes, classes, callable/constructable signatures | Primitives, unions, intersections, tuples, mapped/conditional types, and objects
Declaration merging --> Yes — redeclaring the same name merges fields | No — duplicate declarations cause a compile error
Extending / combining --> extends keyword | & intersection (or extends in generics/constraints)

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

Q16. What are generics in TypeScript, and why do we use them?
=> Generics allow us to create reusable functions, interfaces, and classes that work with different data types while maintaining type safety.

Q17. What is the difference between any and a generic type T?
=> - any: Disables type checking.

- T: Preserves type information and provides type safety.

Q18. What is a generic constraint (extends)?
=> A generic constraint restricts the types that can be passed to a generic by using extends.
Example: T extends { id: number } ensures that T has a numeric id.

Q19. What is the difference between optional and default parameters?
=> - Optional (age?: number): The parameter can be omitted and has no default value.

- Default (age: number = 18): The parameter gets a default value if no argument is provided or undefined is passed.

Q20. What is a generic interface?
=> A generic interface uses a type parameter like T to support different data types while maintaining type safety.
Example: interface ApiResponse<T> { data: T; }

Q21. Why is T | undefined useful when retrieving an item from an array?
=> It represents two possible outcomes: the matching item (T) or undefined if no matching item is found. This helps handle missing data safely.

Q22. What are Utility Types in TypeScript?
=> Utility types are built-in generic types that help transform existing types without creating new types from scratch.
Examples: Partial, Required, Pick, Omit, Readonly, Record.

Q23. Difference between Partial<T> and Required<T>?
=> - Partial<T> – Makes all properties optional.

- Required<T> – Makes all properties mandatory.

Q24. Difference between Pick<T, K> and Omit<T, K>?
=> - Pick<T, K> – Selects specific properties from an existing type.

- Omit<T, K> – Excludes specific properties from an existing type.

Q25. What is Record<K, T>?
=> Record<K, T> creates an object type with keys of type K and values of type T.

Q26. Difference between keyof and typeof?
=> - keyof – Extracts the property names of an object type as a union of string, number, or symbol literal types.

- typeof – Gets the type of an existing variable or value.

Q27. What is a Custom Type Guard, and why do we use it?
=> A custom type guard is a function that checks a value's type and uses a type predicate (value is Type) to help TypeScript narrow that value to a specific type.

Why do we use it?

- To narrow down union types.
- To improve type safety.
- To access type-specific properties safely.

Concept Main purpose --->
Partial<T> => Makes all properties optional
Required<T> => Makes all properties mandatory
Pick<T, K> => Selects specific properties
Omit<T, K> => Removes specific properties
Record<K, T> => Creates an object type
keyof => Extracts property keys
typeof => Gets the type of a value
Custom Type Guard => Narrows down a type

Q28. Why do we use unknown instead of any in error handling?
=> unknown is safer because it requires type checking before accessing properties, whereas any disables type checking.

Q29. What is the purpose of Promise<T> in TypeScript?
=> Promise<T> represents an asynchronous operation that will return a value of type T in the future.

Q30. What is the difference between ApiResponse<T> and ApiResult<T>?
=> - ApiResponse<T> defines the structure of an API response.

- ApiResult<T> represents either a successful result or an error using a union type.

Q31. Why should API request and response types be separated?
=> Because the data sent to the backend and the data received from the backend can be different. Separating them improves type safety and maintainability.

Q32. What is the benefit of creating a reusable service layer?
=> It separates API logic from UI components, avoids code duplication, and makes the application easier to maintain and test.

Q33. What is the difference between an interface and a class in TypeScript?
=> An interface defines the structure and type contract of an object, whereas a class provides implementation
and can create objects using the new keyword.

Q34. Why do we use private properties in a class?
=> Private properties restrict direct access from outside the class and protect internal data from unintended
modifications.

Q35. What is encapsulation?
=> Encapsulation is an OOP concept that combines data and methods inside a class while restricting direct
access to internal data using access modifiers.

Q36. What is the difference between undefined, null, and void?
=> undefined means a variable has been declared but has not been assigned a value. null represents an intentional absence of a value. void indicates that a function does not return a meaningful value.

Q37. How does TypeScript help maintain a large application?
=> TypeScript provides static type checking, interfaces, generics, and better IDE support. It helps detect errors during development, improves code readability, and makes large applications easier to maintain.






--------------------------------------- TypeScript Cheet Sheet Notes -----------------------------------------------

1. TypeScript fundamentals

TypeScript =>	JavaScript with static type checking.
Static typing => Checks types during development/compilation.
Type inference	=> TypeScript automatically determines a variable's type. 
any =>	Disables type checking.
unknown	=> Requires type checking before using the value.
void =>	Function doesn't return a meaningful value.
never =>	Represents values that never occur or functions that don't complete normally.
Type assertion =>	Tells TypeScript to treat a value as a particular type; doesn't perform runtime conversion.

2. Interfaces and types

Interface => Defines the structure of an object.
Type alias => Gives a name to any type, including unions and primitives.
extends	=> Inherits or extends an existing type/interface.
?	=> Makes a property optional.
readonly	=> Prevents reassignment through that property in TypeScript.



3. Union, intersection and narrowing

Union => A \| B	Value can be A or B.
Intersection => A & B	Combines requirements of A and B.
Narrowing =>	Reduces a broad type to a more specific type.
typeof =>	Checks primitive types at runtime or derives a type from a value in type position.
in =>	Checks whether an object contains a property.
Discriminated union	=> Uses a common literal property to distinguish union members.

4. Functions and generics

Generics =>	Create reusable, type-safe functions, interfaces and classes.
T =>	Represents a type parameter.
T extends =>	Restricts a generic to a particular structure or type.
Optional parameter =>	May be omitted.
Default parameter =>	Uses a default value when omitted or passed as undefined.
Promise<T> =>	Represents an asynchronous operation that resolves to T.


5. Utility types 

Partial<T> =>	Makes all properties optional.
Required<T> =>	Makes all properties required.
Pick<T, K> =>	Selects specific properties.
Omit<T, K>	=> Excludes specific properties.
Record<K, T> =>	Creates an object type with keys K and values T.
Readonly<T> =>	Makes all properties readonly.


6. Advanced TypeScript

keyof =>	Produces a union of an object's property keys.
typeof	=> Derives a type from an existing value in a type position.
Type guard =>	A check that narrows a value's type.
Type predicate =>	value is Type tells TypeScript the result of a guard.
as =>	Type assertion.
ApiResponse<T> =>	Reusable generic API response structure.


7. Real project concepts

Service layer =>	Separates business/API logic from UI components.
Request type =>	Defines data sent to the backend.
Response type	=> Defines data received from the backend.
Encapsulation =>	Protects internal data and exposes controlled methods.
private	=> Restricts access to class members.
Class =>	Provides implementation and creates objects.
Interface vs class =>	Interface defines a contract; class implements behavior.