// part A (Understanding of Typescript)
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 20)); // 30
// add(10, "20"); // Type error 

// part B (Primitive Types)
let taskTitle: string = "Learn TypeScript";
let estimatedHours: number = 3;
let isCompleted: boolean = false;

console.log(taskTitle); 
console.log(estimatedHours); 
console.log(isCompleted); 

// part C (Type Inference)
let username = "Yogesh";
let age = 23;

username = "Developer"; // Valid
// age = "Twenty-three";   // Type error

console.log(username); 
console.log(age); 

// part D (Array And Objects)
const taskIds: number[] = [1, 2, 3];

const task: {
  id: number;
  title: string;
  completed: boolean;
} = {
  id: 1,
  title: "Learn TypeScript",
  completed: false,
};