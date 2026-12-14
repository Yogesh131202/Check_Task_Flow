export const createTaskIdGenerator = () => {
    let lastId = 0;
    return () => {
        lastId ++;
        return lastId;
    };
};

export const createTaskManager = () => {

    const tasks = [];
    const taskIdGenerator = createTaskIdGenerator();

    function addTask(title) {

        if (!title || !title.trim()) {
            throw new Error("Task title is required");
        }

        const newTask = {
            id: taskIdGenerator(),
            title,
            status: "pending",
        };
        tasks.push(newTask);
        return { ...newTask };
    }

    function getTasks() {
        return tasks.map((task) => ({ ...task }));
    }

    function removeTask(taskId) {
        const index = tasks.findIndex((task) => task.id === taskId);
        if (index !== -1) {
            tasks.splice(index, 1);
            return true;
        }
        return false;
    }

    return {
    addTask,
    getTasks,
    removeTask
};

}