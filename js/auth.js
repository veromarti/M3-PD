import { getUsers, saveUser } from "./../js/storage.js";

let users = getCachedUsers();
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const loggedUser = sessionStorage.getItem("loggedUser");
const errorMsg = document.getElementById("error-message");

document.addEventListener("DOMContentLoaded", async () => {
  const registeredUsers = await getUsers();

  cacheUsers(registeredUsers);
  checkSession();
});

function checkSession() {
  if (loggedUser) {
    if (loggedUser["role"] === "admin") {
      window.location.href = "./../pages/dashboard.html";
      return;
    }
    if (loggedUser["role"] === "user") {
      window.location.href = "./../pages/task-manager.html";
      return;
    }
  }
}

function cacheUsers(usersList) {
  localStorage.setItem("users", JSON.stringify(usersList));
}

function getCachedUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function getFormInfo(inputForm) {
  const user = {};
  for (const [key, value] of inputForm) {
    user[key] = value;
  }
  return user;
}

async function handleRegister(userInput) {
  const emailExists = users.some((u) => u.email === userInput.email);

  console.log(userInput);
  console.log(userInput.password);
  console.log(userInput.confirmPassword);
  console.log(userInput.password === userInput.confirmPassword);

  if (errorMsg) {
    errorMsg.textContent = "";
    errorMsg.style.display = "none";
  }

  if (emailExists) {
    errorMsg.textContent = "User already exists";
    errorMsg.style.display = "block";
    return;
  }

  // if (!(userInput.password == userInput.passwordConfirm)) {
  //   errorMsg.textContent = "Passwords don't match";
  //   errorMsg.style.display = "block";
  //   return;
  // }

  userInput.role = "user";
  delete userInput.confirmPassword;
  alert("wait");

  try {
    alert("wait");
    await userRegistration(userInput);
    window.location.href = "./../index.html";
  } catch (error) {
    console.error("Registration failed:", error);
  }
}

function validateUser(userInput) {
  const user = users.find((u) => u.email === userInput.email);
  if (!user) {
    return { status: "NOT_FOUND" };
  }

  if (user.password !== userInput.password) {
    return { status: "WRONG_CREDENTIALS" };
  }

  return { status: "OK", user };
}

function handleLogin(userInput) {
  const result = validateUser(userInput);

  if (errorMsg) {
    errorMsg.textContent = "";
    errorMsg.style.display = "none";
  }

  if (result.status === "OK") {
    sessionStorage.setItem("loggedUser", JSON.stringify(result.user));

    if (result.user["role"] === "admin") {
      window.location.href = "./../pages/dashboard.html";
      return;
    }
    if (result.user["role"] === "user") {
      window.location.href = "./../pages/task-manager.html";
      return;
    }
  }

  if (result.status === "WRONG_CREDENTIALS") {
    errorMsg.textContent = "Wrong Credentials";
    errorMsg.style.display = "block";
    return;
  }

  if (result.status === "NOT_FOUND") {
    alert("User does not exist");
    window.location.href = "./../pages/register.html";
    return;
  }
}

async function userRegistration(userInfo) {
  try {
    await saveUser(userInfo);
    const allUsers = await getUsers();
    cacheUsers(allUsers);
    users = getCachedUsers();
  } catch (error) {
    console.error("Error during registration:", error);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    alert("Something went wrong. Please try again.");
    throw error;
  }
}

// ===== LOGIN =====

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputForm = new FormData(loginForm);
  const userInput = getFormInfo(inputForm);

  handleLogin(userInput);
});

// ===== REGISTER =====

registerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputForm = new FormData(registerForm);
  const userInput = getFormInfo(inputForm);
  console.log(userInput);

  handleRegister(userInput);
});
