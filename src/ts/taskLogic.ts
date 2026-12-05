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


export function editTask(tasks: Task[], taskId: number, updatedTask: Partial<Task>): Task[] {
    return tasks.map(task => task.id === taskId ? { ...task, ...updatedTask }
        : task
    )
}

export function deleteTask(tasks: Task[], taskId: number): Task[] {
    return tasks.filter(task => task.id !== taskId)
}

export function toggleTask(tasks: Task[], taskId: number): Task[] {
    return tasks.map(task => task.id === taskId ?
        {...task,status:task.status === "Completed" ? "Pending" : "Completed"}
        : task
    )
}


export function getTasks(tasks: Task[]) : Task[]{
    return tasks
}