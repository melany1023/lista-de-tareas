// Referencias
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Cargar tareas desde localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Agregar tarea
addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Escribe una tarea.");

  const li = createTaskElement(taskText);
  taskList.appendChild(li);

  saveTask(taskText);
  taskInput.value = "";

  // 🎉 Lanzar confetti al agregar tarea
  launchConfetti();
}

// Crear elemento <li>
function createTaskElement(text) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Editar";
  editBtn.classList.add("edit");
  editBtn.onclick = () => editTask(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.classList.add("delete");
  deleteBtn.onclick = () => deleteTask(li, text);

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  return li;
}

// Editar tarea
function editTask(span) {
  const newText = prompt("Editar tarea:", span.textContent);
  if (newText !== null && newText.trim() !== "") {
    updateTask(span.textContent, newText.trim());
    span.textContent = newText.trim();
  }
}

// Eliminar tarea
function deleteTask(li, text) {
  if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
    taskList.removeChild(li);
    removeTask(text);
  }
}

// Guardar en localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Cargar desde localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
}

// Actualizar en localStorage
function updateTask(oldText, newText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const index = tasks.indexOf(oldText);
  if (index !== -1) {
    tasks[index] = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}

// Eliminar de localStorage
function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🎊 Función confetti
function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

