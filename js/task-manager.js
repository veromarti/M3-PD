import { getTasks, saveTask, updateTask, deleteTask } from "./storage.js";
import { calculateTaskMetrics, getPriorityBadgeClass, getStatusBadgeClass, addEditListeners } from "./admin.js";

const currentUser = getSession();
checkSession(currentUser);

let currentUserId = null;

if (currentUser) {
  currentUserId = currentUser.id;
}

const addTaskBtn = document.getElementById("add-task");
const saveNewTaskBtn = document.getElementById("save-task");
const tableBody = document.getElementById("tasks-table");
const saveBtn = document.getElementById("save-task-btn");
const logoutBtn = document.getElementById("log-out-btn")

document.addEventListener("DOMContentLoaded", async () => {
  const savedTasks = await getTasks();

  cacheTasks(savedTasks);

  const userTasks = getTasksByUser(savedTasks, currentUserId);

  cacheTasks(userTasks);

  loadTaskManager();
  renderTopBar()
});

function getSession() {
  const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser"));
  return loggedUser;
}

function checkSession(loggedUser) {
  if (!loggedUser) {
    window.location.href = "./../index.html";
  } else {
    if (loggedUser["role"] !== "user") {
      window.location.href = "./../pages/dashboard.html";
      return;
    }
  }
}

function cacheTasks(tasksList) {
  localStorage.setItem("userTasks", JSON.stringify(tasksList));
}

function getTasksByUser(tasks, userId) {
  return tasks.filter((order) => order.userId === userId);
}

addTaskBtn.addEventListener("click", () => {
  const modal = new bootstrap.Modal(document.getElementById("newTaskModal"));
  modal.show();
});

function renderTopBar(){
    const userInfo = document.getElementById("user-details")

    userInfo.innerHTML =`
        <p class="user-name">${currentUser.name}</p>
        <p class="user-role">Product Designer</p>`
}

function renderUserTasks(tasks) {
  tableBody.innerHTML = "";
  const resultsSection = document.getElementById("results")

  tasks.forEach((task) => {
    
    const row = document.createElement("tr");

    row.innerHTML = `
    <td><input type="checkbox" id="scales" name="scales"/></td>
      <td>${task.title}</td>
     

      <td><span class="badge bg-secondary p-2">
           ${task.category}
         </span></td>

        <td>
        <section class="d-flex w-50 g-4 justify-content-around align-items-center">
          <div class="p-1 ${getPriorityBadgeClass(task.priority)} rounded-circle" style="width: 2px; height: 2px;"></div>
          <span>
            ${task.priority}
          </span>
        </section>
      </td>

       <td>
        <span class="badge ${getStatusBadgeClass(task.status)}">
           ${task.status}
         </span>
      </td>
      <td class="text-end">
        <button 
          class="btn btn-sm btn-outline-primary me-1 edit-btn"
          data-id="${task.id}">
          <i class="bi bi-pencil"></i>
        </button>
        <button 
          class="btn btn-sm btn-outline-danger delete-btn"
          data-id="${task.id}">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;

    tableBody.appendChild(row);
    addEditListeners(tasks);
  });

  resultsSection.innerHTML =  `Showing ${tasks.length} results`

}

function renderMetrics(metrics) {
  document.getElementById("total-tasks").textContent = metrics.total;
  document.getElementById("pending-tasks").textContent = metrics.pending;
  document.getElementById("progress-tasks").textContent = metrics.inProgress;
  document.getElementById("completed-tasks").textContent = metrics.completed;
}

saveNewTaskBtn?.addEventListener("click", async (event) => {
    event.preventDefault();
  const newTask = {
    title: document.getElementById("task-title").value,
    category: document.getElementById("task-category").value,
    priority: document.getElementById("task-priority").value,
    status: document.getElementById("task-status").value,
    dueDate: document.getElementById("task-due-date").value,
    userId:currentUserId,
  };

  await saveTask(newTask);

  const modalEl = document.getElementById("newTaskModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  loadTaskManager();
});

async function loadTaskManager(){
  const tasks = await getTasks();
  const userTasks = getTasksByUser(tasks, currentUserId);
  cacheTasks(userTasks)
  renderUserTasks(userTasks);

  const metrics = calculateTaskMetrics(userTasks);
  renderMetrics(metrics);
}

saveBtn?.addEventListener("click", async () => {
  const updatedTask = {
    id: document.getElementById("edit-task-id").value,
    title: document.getElementById("edit-title").value,
    status: document.getElementById("edit-status").value,
    priority: document.getElementById("edit-priority").value,
    dueDate: document.getElementById("edit-due-date").value,
  };

  await updateTask(updatedTask);

  const modalEl = document.getElementById("editTaskModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  loadAdminDashboard();
});

tableBody.addEventListener("click", async (event) => {
  event.preventDefault();
  event.stopPropagation();

  const deleteBtn = event.target.closest(".delete-btn");

  if (deleteBtn) {
    const taskId = deleteBtn.dataset.id;
    console.log(taskId);

    await deleteTask(taskId);
    loadTaskManager();
  }
});

logoutBtn.addEventListener("click", () => {
    localStorage.clear()
    sessionStorage.clear()
    window.location.href = "./../index.html"
}
)
