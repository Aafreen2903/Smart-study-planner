const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";
    if (task.completed) taskItem.classList.add("completed");

    // Animate appearance with delay based on index
    taskItem.style.animation = `slideInUp 0.5s ease forwards`;
    taskItem.style.animationDelay = `${index * 0.15}s`;

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const title = document.createElement("div");
    title.textContent = task.title;
    title.className = "task-title";

    const date = document.createElement("div");
    date.textContent = `Due: ${task.date}`;
    date.className = "task-date";

    taskInfo.appendChild(title);
    taskInfo.appendChild(date);

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.innerHTML = task.completed ? "&#10004;" : "&#10008;";
    toggleBtn.className = "action-btn";
    toggleBtn.title = task.completed ? "Mark as Incomplete" : "Mark as Complete";
    toggleBtn.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "&#10006;";
    deleteBtn.className = "action-btn";
    deleteBtn.title = "Delete Task";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(deleteBtn);

    taskItem.appendChild(taskInfo);
    taskItem.appendChild(actions);

    taskList.appendChild(taskItem);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("task-title").value.trim();
  const date = document.getElementById("task-date").value;

  if (!title || !date) return;

  tasks.push({ title, date, completed: false });
  saveTasks();
  renderTasks();
  taskForm.reset();
});

renderTasks();
