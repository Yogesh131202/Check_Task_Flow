
  // challenge 1
  let taskTitle: string = "Learn Typescript";
  let taskId: number = 21;
  let taskPriority: string = "high";
  let taskCompletionStatus: boolean = true;
  let eastimatedHours: number = 5;

  // challenge 2
  // let taskTitle2: string = 1;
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
  const tasks: {
  id : number,
  title: string,
  status: string,
  priority: string,
  estimatedHours: number
  }[] = [
    { id : 2,
  title: "Keep Learn",
  status: "Completed",
  priority: "low",
  estimatedHours: 5},
    { id : 3,
  title: "Keep Practicing",
  status: "In Progress", 
  priority: "medium",
  estimatedHours: 3} ,
  {   id: 4,
      title: "Build TaskFlow",
      status: "completed",
      priority: "low",
      estimatedHours: 5,
    },
  {   id: 5,
      title: " TaskFlow",
      status: "completed",
      priority: "low",
      estimatedHours: 4,
    },
  {   id: 6,
      title: "Build ",
      status: "completed",
      priority: "high",
      estimatedHours: 5,
    },
  ];
  //  challenge 5
  // data type any example
  let dataAny: any = "Hello TypeScript";

  console.log(dataAny.toUpperCase()); 

  dataAny = 42;
  console.log(dataAny.toUpperCase()); 

  // data type unkonow example
  let dataUnknown: unknown = "Hello TypeScript";

  if (typeof dataUnknown === "string") {
    console.log(dataUnknown.toUpperCase()); 
  }

  dataUnknown = 100;

  if (typeof dataUnknown === "number") {
    console.log(dataUnknown.toFixed(2)); 
  }
