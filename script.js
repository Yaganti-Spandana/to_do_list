const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
        <button class="complete">${task.completed ? "Undo" : "✓"}</button>
      </div>
    `;
    taskList.appendChild(li);

    // Complete
    li.querySelector(".complete").addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveAndRender();
    });

    // Delete
    li.querySelector(".delete").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveAndRender();
    });

    // Edit
    li.querySelector(".edit").addEventListener("click", () => {
      const newText = prompt("Edit task:", task.text);
      if(newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveAndRender();
      }
    });
  });
}

// Save to localStorage
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Add new task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveAndRender();
  }
});

// Enter key adds task
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addBtn.click();
});

// Initial render
renderTasks();
