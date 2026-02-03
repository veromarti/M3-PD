import { loadAdminDashboard } from "./ui.js";

const currentUser = getSession();
checkSession(currentUser);
const logoutBtn = document.getElementById("log-out-btn")

document.addEventListener("DOMContentLoaded", async () => {
  loadAdminDashboard();
});

function getSession() {
  const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser"));
  return loggedUser;
}

function checkSession(loggedUser) {
  if (!loggedUser) {
    window.location.href = "./../index.html";
    
  }else{
    if (loggedUser["role"] !== "admin") {
      window.location.href = "./../pages/task-manager.html";
      return;
    }
  }
}

logoutBtn.addEventListener("click", () => {
    localStorage.clear()
    sessionStorage.clear()
    window.location.href = "./../index.html"
}
)
