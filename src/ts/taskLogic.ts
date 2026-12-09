export type TaskPriority = "Low" | "Medium" | "High"

export type TaskStatus = "Pending" | "In Progress" | "Completed"

export interface Task {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    priority: TaskPriority;
    status: TaskStatus
}


export function addTask(tasks: Task[], newTask: Task): Task[] {
    return [...tasks, newTask]
}


export function editTask(tasks: Task[], taskId: number, updatedTask: Partial<Omit<Task, "id">>): Task[] {
   return tasks.map(task => task.id === taskId ?
        { ...task, ...updatedTask } : task )
 }

export function deleteTask(tasks: Task[], taskId: number): Task[] {
    return tasks.filter(task => task.id !== taskId)
}

export function toggleTask(tasks: Task[], taskId: number): Task[] {
     return tasks.map((task: Task) => {
        if (task.id === taskId) {
            let newStatus: TaskStatus;

            if (task.status === "Pending") {
                newStatus = "In Progress"
            } else if (task.status === "In Progress") {
                newStatus = "Completed"
            } else {
                newStatus = "Pending"
           }
            return { ...task, status: newStatus }
        }
        return task
    })
}


export function getTasks(tasks: Task[]) : Task[]{
    return tasks
}

export function validateTask(task: Partial<Omit<Task, "id">>): boolean {

    if (!task.title || !task.title.trim()) return false

    if (!task.description || !task.description.trim()) return false

    if (!task.dueDate || Number.isNaN(Date.parse(task.dueDate))) return false

    const validPriorities: TaskPriority[] = ["Low", "Medium", "High"]

    if (!task.priority || !validPriorities.includes(task.priority)) return false

    const validStatuses: TaskStatus[] = ["Pending", "In Progress", "Completed"]

    if (!task.status || !validStatuses.includes(task.status)) return false

    return true
}
