const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const celebrationModal = document.getElementById("celebration-modal");
const closeModal = document.getElementById("close-modal");

function limpiarInput() {
  input.value = "";
}

function eliminarTarea(tarea) {
  tarea.remove();
  updateCounter();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = input.value.trim();

  if (taskText === "") {
    alert("¡Escribí una tarea primero!");
    return;
  }

  const newTask = document.createElement("li");

  const taskName = document.createElement("span");
  taskName.textContent = taskText;

  const completeButton = document.createElement("button");
  completeButton.textContent = "✓";

  completeButton.addEventListener("click", function () {
    taskName.classList.toggle("completed");
    updateCounter();

    const pendingTasks = taskList.querySelectorAll(
      "li:not(:has(.completed))",
    ).length;

    if (taskName.classList.contains("completed") && pendingTasks === 0) {
      celebrationModal.classList.add("show");
    }
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "✕";

  deleteButton.addEventListener("click", function () {
    eliminarTarea(newTask);
  });

  newTask.appendChild(taskName);
  newTask.appendChild(completeButton);
  newTask.appendChild(deleteButton);

  taskList.appendChild(newTask);
  updateCounter();
  closeModal.addEventListener("click", function () {
    celebrationModal.classList.remove("show");
  });

  limpiarInput();
});

function updateCounter() {
  const pendingTasks = taskList.querySelectorAll(
    "li:not(:has(.completed))",
  ).length;

  if (pendingTasks === 0) {
    emptyMessage.textContent = "¡Terminaste todo! 🎉";
  } else {
    emptyMessage.textContent = "";
  }

  document.getElementById("pending-count").textContent =
    pendingTasks + (pendingTasks === 1 ? " pendiente" : " pendientes");
}
// ===== Saludo según la hora =====
const saludo = document.getElementById("saludo");
const fechaHoy = document.getElementById("fecha-hoy");

const ahora = new Date();
const hora = ahora.getHours();

if (hora >= 5 && hora < 12) {
  saludo.textContent = "¡Buen día! ☀️";
} else if (hora >= 12 && hora < 20) {
  saludo.textContent = "¡Buenas tardes! 🌤️";
} else {
  saludo.textContent = "¡Buenas noches! 🌙";
}

fechaHoy.textContent = ahora.toLocaleDateString("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
