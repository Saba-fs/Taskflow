import {addTask,editTask,deleteTask,toggleTask,getTasks,saveTasks,loadTasks,
        filterTasks,searchTasks,sortTasks,getTaskStatistics,validateTask
} from "./taskLogic.js";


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
const sortDueDate = document.getElementById("sortDueDate")

const submitButton = taskForm.querySelector('button[type="submit"]')

let tasks=loadTasks() || []
let editingTaskId = null;

// add and edit tasks

taskForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        dueDate: dueDate.value,
        priority: taskPriority.value,
        status: taskStatus.value
    }


    if (!validateTask(taskData)) {
           alert("Please enter valid task information.");
           return;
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
   // console.log(tasks)

    taskForm.reset()
    submitButton.textContent = "Add Task"
});


//display tasks

function renderTasks() {

    const searchText = searchTask.value.toLowerCase() 
    const selectedStatus = filterStatus.value
    const selectedPriority = filterPriority.value
    
    // search and filter tasks

    let filteredTask = getTasks(tasks)

    filteredTask=searchTasks(filteredTask,searchText)
    filteredTask = filterTasks(filteredTask,selectedStatus)

    if(selectedPriority !== "All"){
        filteredTask=filteredTask.filter(task=> task.priority === selectedPriority)
    }

    const allTasks=sortTasks(filteredTask,sortDueDate.value)

     taskList.innerHTML = "" // Clear previous task cards

      if (allTasks.length === 0) {
         const showMessage=document.createElement("p")
         showMessage.className="text-center text-slate-400 py-10"

         if(tasks.length === 0){
            showMessage.textContent="No tasks available. Add your first task!"
         }else{
            showMessage.textContent="No matching tasks found!"
         }
         taskList.appendChild(showMessage)
         return
      }

      //display each task 

      allTasks.forEach(task => {
         const taskCard = document.createElement("div")
         taskCard.className = "border border-slate-200 rounded-lg p-5 mb-4"
         
         taskCard.innerHTML = `
             <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div class="flex-1 min-w-0">
                   <h3 class="task-title text-lg font-semibold text-slate-800 break-words">
                    </h3>

                    <p class="task-description text-slate-500 mt-2 break-words">
                    </p>

                    <div class="flex flex-wrap gap-4 mt-4 text-sm">
                        <span class="task-date"></span>
                        <span class="task-priority"></span>
                        <span class="task-status"></span>
                    </div>
                </div>

                <div class="flex flex-wrap gap-2">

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

            taskCard.querySelector(".task-title").textContent = task.title
            taskCard.querySelector(".task-description").textContent = task.description || ""
            taskCard.querySelector(".task-date").textContent = `Due: ${task.dueDate}`
            taskCard.querySelector(".task-priority").textContent =`Priority: ${task.priority}`
            taskCard.querySelector(".task-status").textContent =`Status: ${task.status}`
       
         taskList.appendChild(taskCard)
      })
}  

searchTask.addEventListener("input", renderTasks)
filterStatus.addEventListener("change", renderTasks)
filterPriority.addEventListener("change", renderTasks)
sortDueDate.addEventListener("change",renderTasks)


taskList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-btn")) {

        const confirmDelete = confirm("Are you sure you want to delete this task?")
        if (!confirmDelete) return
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

    const statistics =getTaskStatistics(tasks)

    totalTasks.textContent=statistics.total
    pendingTasks.textContent=statistics.pending
    inProgressTasks.textContent=statistics.inProgress
    completedTasks.textContent=statistics.completed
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

    submitButton.textContent= "Update Task"

    taskForm.scrollIntoView({ behavior: "smooth",block:"center" })
    taskTitle.focus()
}

taskForm.addEventListener("reset", function(){
    editingTaskId = null
    submitButton.textContent = "Add Task"
})


renderTasks()
updateDashboard()
