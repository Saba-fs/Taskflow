import {addTask,editTask,deleteTask,toggleTask,getTasks,saveTasks,loadTasks} from "./taskLogic.js";


const taskForm = document.getElementById("taskForm")
const taskList = document.getElementById("taskList")
const taskTitle = document.getElementById("taskTitle")
const taskDescription = document.getElementById("taskDescription")
const dueDate = document.getElementById("dueDate")
const taskPriority = document.getElementById("taskPriority")
const taskStatus = document.getElementById("taskStatus")

const totalTasks = document.getElementById("totalTasks")
const pendingTasks = document.getElementById("pendingTasks")
const inProgressTasks = document.getElementById("inProgressTasks")
const completedTasks = document.getElementById("completedTasks")

const searchTask = document.getElementById("searchTask")
const filterStatus = document.getElementById("filterStatus")
const filterPriority = document.getElementById("filterPriority")

let tasks=loadTasks()
let editingTaskId = null;


taskForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        dueDate: dueDate.value,
        priority: taskPriority.value,
        status: taskStatus.value
    }

    if(editingTaskId !== null){
        tasks=editTask(tasks,editingTaskId,taskData)
        editingTaskId=null
    }else{
        const newTask={
            id:Date.now(),
            ...taskData
        }
        tasks = addTask(tasks, newTask)
    }

    saveTasks(tasks)
    renderTasks()
    updateDashboard()
    console.log(tasks)
    taskForm.reset()
});


//display task

function renderTasks() {

    const searchText = searchTask.value.toLowerCase() 
    const selectedStatus = filterStatus.value
    const selectedPriority = filterPriority.value
    
    const allTasks = getTasks(tasks).filter(task=>{
        const matchesSearch = task.title.toLowerCase().includes(searchText)

        const matchesStatus = selectedStatus === "All" ||task.status === selectedStatus
        const matchesPriority = selectedPriority === "All" ||task.priority === selectedPriority

         return matchesSearch && matchesStatus && matchesPriority
    })

     taskList.innerHTML = ""
      if (allTasks.length === 0) {
         if(tasks.length === 0){
              taskList.innerHTML = `
            <p class="text-center text-slate-400 py-10">
                No tasks available. Add your first task!
            </p>
            `
         }else{
             taskList.innerHTML = `
            <p class="text-center text-slate-400 py-10">
                No matching tasks found !
            </p>
             `
         }
        
        return
      }

      allTasks.forEach(task => {
         const taskCard = document.createElement("div")
         taskCard.className = "border border-slate-200 rounded-lg p-5 mb-4"
         
         taskCard.innerHTML = `
             <div class="flex justify-between items-start gap-4">
                <div>
                   <h3 class="text-lg font-semibold text-slate-800">
                       ${task.title}
                    </h3>
                    <p class="text-slate-500 mt-2">
                        ${task.description}
                    </p>

                    <div class="flex flex-wrap gap-4 mt-4 text-sm">
                        <span>Due: ${task.dueDate}</span>
                        <span>Priority: ${task.priority}</span>
                        <span>Status: ${task.status}</span>
                    </div>
                </div>

                <div class="flex gap-2">

                   <button class="status-btn bg-green-100 text-green-600 px-3 py-2 rounded-lg hover:bg-green-200"
                      data-id="${task.id}">
                        Change Status
                  </button>
                  <button class="edit-btn bg-indigo-100 text-indigo-600 px-3 py-2 rounded-lg hover:bg-indigo-200"
                     data-id="${task.id}">
                        Edit
                   </button>
                  <button class="delete-btn bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200"
                   data-id="${task.id}">
                        Delete
                  </button>
                </div>
            </div>
           `
        taskList.appendChild(taskCard)
      })
}  

searchTask.addEventListener("input", renderTasks);
filterStatus.addEventListener("change", renderTasks);
filterPriority.addEventListener("change", renderTasks);


taskList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-btn")) {
        const taskId = Number(event.target.dataset.id)
        tasks = deleteTask(tasks, taskId)

        saveTasks(tasks)
        renderTasks()
        updateDashboard()
    }
     if (event.target.classList.contains("edit-btn")) {
        const taskId = Number(event.target.dataset.id)
        editTaskDetails(taskId)
    }
    if (event.target.classList.contains("status-btn")) {
    const taskId = Number(event.target.dataset.id);
    tasks = toggleTask(tasks, taskId);

    saveTasks(tasks);
    renderTasks();
    updateDashboard();
}
})


function updateDashboard() {

    const allTasks = getTasks(tasks)
    totalTasks.textContent = allTasks.length

    pendingTasks.textContent = allTasks.filter(
        task => task.status === "Pending").length

    inProgressTasks.textContent = allTasks.filter(
        task => task.status === "In Progress" ).length

     completedTasks.textContent = allTasks.filter(
        task => task.status === "Completed").length
}


function editTaskDetails(taskId){

    const task = tasks.find(task => task.id === taskId)
    if (!task) return;
    editingTaskId=taskId

    taskTitle.value = task.title
    taskDescription.value = task.description
    dueDate.value = task.dueDate
    taskPriority.value = task.priority
    taskStatus.value = task.status

    taskForm.scrollIntoView({ behavior: "smooth" })
}


renderTasks()
updateDashboard()