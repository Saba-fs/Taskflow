export function addTask(tasks, newTask) {
    return [...tasks, newTask];
}
export function editTask(tasks, taskId, updatedTask) {
    return tasks.map(task => task.id === taskId ? Object.assign(Object.assign({}, task), updatedTask) : task);
}
export function deleteTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}
export function toggleTask(tasks, taskId) {
    return tasks.map((task) => {
        if (task.id === taskId) {
            let newStatus;
            if (task.status === "Pending") {
                newStatus = "In Progress";
            }
            else if (task.status === "In Progress") {
                newStatus = "Completed";
            }
            else {
                newStatus = "Pending";
            }
            return Object.assign(Object.assign({}, task), { status: newStatus });
        }
        return task;
    });
}
export function getTasks(tasks) {
    return tasks;
}
export function filterTasks(tasks, status) {
    if (status === "All") {
        return tasks;
    }
    return tasks.filter(task => task.status === status);
}
export function searchTasks(tasks, keyword) {
    const searchText = keyword.trim().toLowerCase();
    return tasks.filter(task => task.title.toLowerCase().includes(searchText));
}
export function validateTask(task) {
    if (!task.title || !task.title.trim()) {
        return false;
    }
    if (!task.description || !task.description.trim()) {
        return false;
    }
    if (!task.dueDate || Number.isNaN(Date.parse(task.dueDate))) {
        return false;
    }
    const validPriorities = ["Low", "Medium", "High"];
    if (!task.priority || !validPriorities.includes(task.priority)) {
        return false;
    }
    const validStatuses = ["Pending", "In Progress", "Completed"];
    if (!task.status || !validStatuses.includes(task.status)) {
        return false;
    }
    return true;
}
export function sortTasks(tasks, sortOrder) {
    const sortedTasks = [...tasks];
    if (sortOrder === "ascending") {
        // Earliest due date first
        sortedTasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
    }
    else if (sortOrder === "descending") {
        sortedTasks.sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());
    }
    else if (sortOrder === "recent") {
        sortedTasks.sort((a, b) => b.id - a.id);
    }
    return sortedTasks;
}
export function getTaskStatistics(tasks) {
    return {
        total: tasks.length,
        pending: tasks.filter(task => task.status === "Pending").length,
        inProgress: tasks.filter(task => task.status === "In Progress").length,
        completed: tasks.filter(task => task.status === "Completed").length,
    };
}
export function saveTasks(tasks) {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
}
export function loadTasks() {
    try {
        const savedTasks = localStorage.getItem("taskflow_tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    }
    catch (error) {
        console.error("Error loading tasks:", error);
        return [];
    }
}
