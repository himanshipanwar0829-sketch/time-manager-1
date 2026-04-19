document.addEventListener("DOMContentLoaded", () => {

  // ===== ELEMENTS =====
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const taskPriority = document.getElementById("taskPriority");
  const taskList = document.getElementById("taskList");
  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");

  const addBtn = document.getElementById("addBtn");
  const startBtn = document.getElementById("startBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const resetBtn = document.getElementById("resetBtn");
  const timerDisplay = document.getElementById("timerDisplay");

  let tasks = [];

  // ===== ADD TASK =====
  addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = taskDate.value;
    const priority = taskPriority.value;

    if (text === "") return;

    tasks.push({
      text,
      date,
      priority,
      completed: false
    });

    taskInput.value = "";
    taskDate.value = "";

    renderTasks();
  });

  // ===== RENDER TASKS =====
  function renderTasks() {
    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {
      if (task.completed) completedCount++;

      let color =
        task.priority === "High" ? "#ff4d4d" :
        task.priority === "Medium" ? "#ffa500" :
        "#28a745";

      const div = document.createElement("div");

      div.innerHTML = `
        <div style="display:flex; justify-content:space-between; padding:10px; margin-bottom:10px; background:#f5f5f5; border-radius:8px;">
          
          <div>
            <input type="checkbox" ${task.completed ? "checked" : ""} data-index="${index}">
            <span style="margin-left:8px; text-decoration:${task.completed ? "line-through" : "none"}">
              ${task.text}
            </span>
            <br>
            <small>${task.date || "No date"}</small>
          </div>

          <div>
            <span style="background:${color}; color:white; padding:3px 8px; border-radius:10px;">
              ${task.priority}
            </span>
            <button data-delete="${index}" style="margin-left:10px;">X</button>
          </div>
        </div>
      `;

      taskList.appendChild(div);
    });

    // ===== CHECKBOX EVENT =====
    document.querySelectorAll("input[type='checkbox']").forEach(cb => {
      cb.addEventListener("change", (e) => {
        const i = e.target.dataset.index;
        tasks[i].completed = !tasks[i].completed;
        renderTasks();
      });
    });

    // ===== DELETE EVENT =====
    document.querySelectorAll("button[data-delete]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const i = e.target.dataset.delete;
        tasks.splice(i, 1);
        renderTasks();
      });
    });

    // ===== PROGRESS =====
    let percent = tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;
    progressText.innerText = `${Math.round(percent)}% completed`;
    progressBar.style.width = percent + "%";
  }

  // ===== TIMER =====
  let timerInterval = null;
  let timeLeft = 25 * 60;

  function updateDisplay() {
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;

    timerDisplay.innerText =
      `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  startBtn.addEventListener("click", () => {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("Time's up!");
      }
    }, 1000);
  });

  pauseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateDisplay();
  });

  updateDisplay();
});
// DARK MODE
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Save mode
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// Load saved mode
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
};