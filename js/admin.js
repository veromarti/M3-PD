export function calculateTaskMetrics(tasks) {
  const total = tasks.length;

  const pending = tasks.filter(task => task.status === "pending").length;
  const inProgress = tasks.filter(task => task.status === "in progress").length;
  const completed = tasks.filter(task => task.status === "completed").length;

  return {
    total,
    pending,
    inProgress,
    completed
  };
}

export function getStatusBadgeClass(status) {
  switch (status) {
    case "pending":
      return "bg-warning";
    case "in progress":
      return "bg-primary";
    case "completed":
      return "bg-success";
    default:
      return "bg-secondary";
  }
}

export function getPriorityBadgeClass(priority) {
  switch (priority) {
    case "low":
      return "bg-success";
    case "medium":
      return "bg-warning";
    case "high":
      return "bg-danger";
    default:
      return "bg-secondary";
  }
}

export function addEditListeners(tasks) {
  const editButtons = document.querySelectorAll(".edit-btn");

  editButtons.forEach(button => {
    button.addEventListener("click", () => {
      const taskId = button.dataset.id;
      const task = tasks.find(t => t.id === taskId);

      document.getElementById("edit-task-id").value = task.id;
      document.getElementById("edit-title").value = task.title;
      document.getElementById("edit-status").value = task.status;
      document.getElementById("edit-priority").value = task.priority;
      document.getElementById("edit-due-date").value = task.dueDate;

      const modal = new bootstrap.Modal(
        document.getElementById("editTaskModal")
      );
      modal.show();
    });
  });
}

