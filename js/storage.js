const API_URL = "http://localhost:3000";

export async function getUsers() {
  try {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
      throw new Error("Error fetching users");
    }

    return response.json();
  } catch (error) {
    console.error("getUsers failed:", error);
    throw error; 
  }
}

export async function saveUser(user) {
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      throw new Error("Error saving user");
    }

    return response.json();
  } catch (error) {
    console.error("saveUser failed:", error);
    throw error; 
  }
}

export async function getTasks() {
  try {
    const response = await fetch(`${API_URL}/tasks`);

    if (!response.ok) {
      throw new Error("Error fetching tasks");
    }

    return response.json();
  } catch (error) {
    console.error("getTasks failed:", error);
    throw error; 
  }
}

export async function updateTask(task) {
  await fetch(`${API_URL}/tasks/${task.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(task)
  });
}

export async function deleteTask(taskId) {
  const deleted = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: "DELETE"
  });

  return await deleted.json();
}

export async function saveTask(task){
    const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(task)
  });

  return response.json();
}