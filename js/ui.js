import {
  calculateTaskMetrics,
  addEditListeners,
  getPriorityBadgeClass,
  getStatusBadgeClass,
} from "./admin.js";

import { getTasks, updateTask, deleteTask } from "./storage.js";

const users = JSON.parse(localStorage.getItem("users") || "[]");
const saveBtn = document.getElementById("save-task-btn");
const tableBody = document.getElementById("tasks-table");

export function renderAdminTasks(tasks) {
  
  tableBody.innerHTML = "";

  tasks.forEach((task) => {
    const assigneUser = users.filter((user) => user.id === task.userId);

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.title}</td>
      <td>${assigneUser[0].name}</td>
      <td>
        <span class="badge ${getStatusBadgeClass(task.status)}">
           ${task.status}
         </span>
      </td>
      <td>
        <section class="d-flex justify-content-around align-items-center">
          <div class="p-1 ${getPriorityBadgeClass(task.priority)} rounded-circle" style="width: 2px; height: 2px;"></div>
          <span>
            ${task.priority}
          </span>
        </section>
      </td>
      <td>${task.dueDate}</td>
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
  });

  addEditListeners(tasks);
}

export async function loadAdminDashboard() {
  const tasks = await getTasks();
  renderAdminTasks(tasks);

  const metrics = calculateTaskMetrics(tasks);
  renderMetrics(metrics);
}

document.addEventListener("DOMContentLoaded", () => {
  loadAdminDashboard();
});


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

export function renderMetrics(metrics) {
  document.getElementById("total-tasks").textContent = metrics.total;
  document.getElementById("pending-tasks").textContent = metrics.pending;
  document.getElementById("progress-tasks").textContent = metrics.inProgress;
  document.getElementById("completed-tasks").textContent = metrics.completed;
}

tableBody.addEventListener("click", async (event) => {
  event.preventDefault();
  event.stopPropagation();

  const deleteBtn = event.target.closest(".delete-btn");

  if (deleteBtn) {
    const taskId = deleteBtn.dataset.id;
    console.log(taskId);

    await deleteTask(taskId);
    loadAdminDashboard();
  }
});


