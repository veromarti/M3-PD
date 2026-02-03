import { getTasks } from "./storage.js";

const currentUser = getSession();
checkSession(currentUser);

let currentUserId = null;

const logoutBtn = document.getElementById("log-out-btn")

if (currentUser) {
  currentUserId = currentUser.id;
}

document.addEventListener("DOMContentLoaded", async () => {
  const savedTasks = await getTasks();

  const userTasks = getTasksByUser(savedTasks, currentUserId);
  const taskQuantity = userTasks.length

  cacheTasks(userTasks);
  renderProfile(currentUser, taskQuantity);
});

function getSession() {
  const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser"));
  return loggedUser;
}

function cacheTasks(tasksList) {
  localStorage.setItem("userTasks", JSON.stringify(tasksList));
}

function getTasksByUser(tasks, userId) {
  return tasks.filter((order) => order.userId === userId);
}

function getCachedTasks() {
  return JSON.parse(localStorage.getItem("userTasks") || "[]");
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

function renderProfile(user, tasksQuantity){
    const profilePreview = document.getElementById("user-preview");
    const personalInfo = document.getElementById("personal-information");

    profilePreview.innerHTML = `              
        <h5 class="fw-bold mb-1">${user.name}</h5>
            <span class="badge bg-primary badge-role mb-3">${user.role}</span>

            <div class="d-flex justify-content-center align-items-center gap-2 my-3 text-muted small">
            <i class="bi bi-envelope"></i>
            <span>${user.email}</span>
            </div>

            <div class="border-top pt-3">
            <h6 class="fw-bold mb-0">${tasksQuantity}</h6>
            <small class="text-muted">Tasks</small>
        </div>`;

    personalInfo.innerHTML = `              
        <div class="col-12 col-md-6">
            <small class="text-muted">Full Name</small>
            <p class="fw-semibold mb-0">${user.name}</p>
        </div>

        <div class="col-12 col-md-6">
            <small class="text-muted">Employee ID</small>
            <p class="fw-semibold mb-0">${user.id}</p>
        </div>

        <div class="col-12 col-md-6">
            <small class="text-muted">Phone</small>
            <p class="fw-semibold mb-0">+1 (555) 123-4567</p>
        </div>

        <div class="col-12 col-md-6">
            <small class="text-muted">Department</small><br>
            <span class="badge bg-warning text-dark">Computer Science</span>
        </div>

        <div class="col-12 col-md-6">
            <small class="text-muted">Role Level</small>
            <p class="fw-semibold mb-0">Senior Administrator</p>
        </div>

        <div class="col-12 col-md-6">
            <small class="text-muted">Join Date</small>
            <p class="fw-semibold mb-0">September 14, 2020</p>
        </div>`
}

logoutBtn.addEventListener("click", () => {
    localStorage.clear()
    sessionStorage.clear()
    window.location.href = "./../index.html"
}
)
