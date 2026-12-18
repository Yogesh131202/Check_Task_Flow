
// challenge 1
let taskTitle: String = "Learn Typescript";
let taskId: number = 21;
let taskPriority: String = "high";
let taskCompletionStatus: boolean = true;
let eastimatedHours: number = 5;

// challenge 2
// let taskTitle2: String = 1;
// let taskId2: number = "21";
// let taskPriority2: undefined = 3;
// let taskCompletionStatus2: boolean = "true";
// let eastimatedHours2: number = true;

// challenge 3 
function calculateTaskHours(
  hours: number,
  days: number
): number {
  // Your implementation
  let ans: number = hours * days;
  return ans;
}
console.log("ANSWER =", calculateTaskHours(5 , 2));

// challenge 4
const task: any[] = [1, "Learn Typescript", "pending", "high", 2];

const tasks: {
 id : number,
 title: String,
 status: String,
 priority: String,
 estimatedHours: number
} = { id : 2,
 title: "Keep Learn",
 status: "Completed",
 priority: "low",
 estimatedHours: 5}

//  challenge 5
let value: any = 5
let time: unknown;
