export function addTask(tasks, newTask) {
    return [...tasks, newTask];
}
export function editTask(tasks, taskId, updatedTask) {
    return tasks.map(task => task.id === taskId ? { ...task, ...updatedTask }
        : task);
}
export function deleteTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}
export function toggleTask(tasks, taskId) {
    return tasks.map(task => {
        if(task.id=== taskId){
            let newStatus;

            if(task.status === "Pending"){
                newStatus="In Progress"
            }else if(task.status === "In Progress"){
                newStatus="Completed"
            }else{
                newStatus="Pending"
            }
            return {...task,status:newStatus}
        }
        return task
    });
}
export function getTasks(tasks) {
    return tasks;
}
export function saveTasks(tasks) {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks))
}
export function loadTasks() {
    const savedTasks = localStorage.getItem("taskflow_tasks")

    return savedTasks ? JSON.parse(savedTasks) : []
}