export type TaskPriority = "Low" | "Medium" | "High"

export type TaskStatus = "Pending" | "In Progress" | "Completed"

export type SortOrder = "ascending" | "descending" | "recent"

export interface Task {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    priority: TaskPriority;
    status: TaskStatus
}

export interface TaskStatistics {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
}

export function addTask(tasks: Task[], newTask: Task): Task[] {
    return [...tasks, newTask]
}


export function editTask(tasks: Task[], taskId: number, updatedTask: Partial<Omit<Task, "id">>): Task[] {
    return tasks.map(task => task.id === taskId ?
        { ...task, ...updatedTask } : task
    )
}

export function deleteTask(tasks: Task[], taskId: number): Task[] {
    return tasks.filter(task => task.id !== taskId)
}

export function toggleTask(tasks: Task[], taskId: number): Task[] {
    return tasks.map((task: Task) => {
        if (task.id === taskId) {
            let newStatus: TaskStatus;

            if (task.status === "Pending") {
                newStatus = "In Progress";
            } else if (task.status === "In Progress") {
                newStatus = "Completed";
            } else {
                newStatus = "Pending";
            }

            return { ...task, status: newStatus };
        }
        return task;
    });
}


export function getTasks(tasks: Task[]): Task[] {
    return tasks
}

export function filterTasks(tasks: Task[], status: TaskStatus | "All"): Task[] {
    if (status === "All") {
        return tasks;
    }
    return tasks.filter(task => task.status === status);
}

export function searchTasks(tasks: Task[], keyword: string): Task[] {
    const searchText = keyword.trim().toLowerCase();

    return tasks.filter(task => task.title.toLowerCase().includes(searchText))
}

export function validateTask(task: Partial<Omit<Task, "id">>): boolean {

    if (!task.title || !task.title.trim()) {
        return false
    }
    if (!task.description || !task.description.trim()) {
        return false
    }
    if (!task.dueDate || Number.isNaN(Date.parse(task.dueDate))) {
        return false
    }

    const validPriorities: TaskPriority[] = ["Low", "Medium", "High"]

    if (!task.priority || !validPriorities.includes(task.priority)) {
        return false
    }

    const validStatuses: TaskStatus[] = ["Pending", "In Progress", "Completed"]

    if (!task.status || !validStatuses.includes(task.status)) {
        return false
    }
    return true
}

export function sortTasks(tasks: Task[],sortOrder: SortOrder): Task[] {

    const sortedTasks=[...tasks]

    if (sortOrder === "ascending") {
        // Earliest due date first
        sortedTasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    }
     else if (sortOrder === "descending") {
        sortedTasks.sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
    }
     else if (sortOrder === "recent") {
        sortedTasks.sort((a, b) => b.id - a.id)
    }
    return sortedTasks
}

export function getTaskStatistics(tasks: Task[]): TaskStatistics {
    return {
        total: tasks.length,
        pending: tasks.filter(task => task.status === "Pending").length,
        inProgress: tasks.filter(task => task.status === "In Progress").length,
        completed: tasks.filter(task => task.status === "Completed").length,

    }
}

export function saveTasks(tasks: Task[]): void {
     localStorage.setItem("taskflow_tasks",JSON.stringify(tasks));
}

export function loadTasks(): Task[] {

    try {
        const savedTasks = localStorage.getItem("taskflow_tasks");
        return savedTasks ? JSON.parse(savedTasks) as Task[] : [];
    } catch (error) {
        console.error("Error loading tasks:", error);
        return [];
    }
}
