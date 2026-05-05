// SHOW LOGIN
function showLogin() {
  loginBox.classList.remove("hidden");
}

// SHOW SIGNUP
function showSignup() {
  loginBox.classList.add("hidden");
}

// SIGNUP
function signup() {
  let user = {
    name: signupName.value,
    email: signupEmail.value,
    password: signupPassword.value
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Account created!");
}

// LOGIN
function login() {
  let user = JSON.parse(localStorage.getItem("user"));

  if (
    user &&
    loginEmail.value === user.email &&
    loginPassword.value === user.password
  ) {
    authPage.classList.add("hidden");
    dashboard.classList.remove("hidden");
    loadTasks();
  } else {
    alert("Invalid login");
  }
}

// LOGOUT
function logout() {
  location.reload();
}

// ADD TASK
function addTask() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push({
    text: taskInput.value,
    time: taskTime.value
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  taskTime.value = "";

  loadTasks();
}

// LOAD TASKS
function loadTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <div>
        <b>${task.text}</b><br>
        <small>⏰ Deadline: ${formatDate(task.time)}</small>
      </div>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

// DELETE TASK
function deleteTask(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

// FORMAT DATE (IMPORTANT FIX)
function formatDate(dateString) {
  if (!dateString) return "No deadline";

  let date = new Date(dateString);
  return date.toLocaleString();
}