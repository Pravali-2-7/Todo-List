let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");

function renderTasks(filteredTasks = tasks) {
  taskList.innerHTML = "";
  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.dataset.id = task.id;

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="completeBtn">${task.completed ? "Undo" : "Complete"}</button>
        <button class="deleteBtn">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return alert("Task cannot be empty!");

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
});

taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  const id = Number(li.dataset.id);

  if (e.target.classList.contains("completeBtn")) {
    tasks = tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
  }

  if (e.target.classList.contains("deleteBtn")) {
    tasks = tasks.filter(task => task.id !== id);
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = tasks.filter(task => task.text.toLowerCase().includes(query));
  renderTasks(filtered);
});

renderTasks();
