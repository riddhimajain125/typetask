
import {
  addTask,
  completeTask,
  filterByStatus,
  deleteTask
} from "./model.js";

import type { Task, TaskStatus } from "./model.js";

// Get HTML elements with proper types
const titleInput = document.getElementById("title") as HTMLInputElement;
const addButton = document.getElementById("add-btn") as HTMLButtonElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const taskCount = document.getElementById("task-count") as HTMLSpanElement;
const emptyMessage = document.getElementById("empty-message") as HTMLParagraphElement;

const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter");

// Store tasks
let tasks: Task[] = [];

// Current filter
let currentFilter: "all" | TaskStatus = "all";

// Render tasks on screen
function renderTasks(): void {
  taskList.innerHTML = "";

  const visibleTasks: Task[] =
    currentFilter === "all"
      ? tasks
      : filterByStatus(tasks, currentFilter);

  taskCount.textContent = `${visibleTasks.length} tasks`;

  emptyMessage.style.display =
    visibleTasks.length === 0 ? "block" : "none";

  visibleTasks.forEach((task: Task) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = task.status.toUpperCase();

    info.append(title, status);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    if (task.status !== "done") {
      const completeButton = document.createElement("button");
      completeButton.textContent = "Complete";

      completeButton.addEventListener("click", () => {
        tasks = completeTask(tasks, task.id);
        renderTasks();
      });

      actions.appendChild(completeButton);
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id);
      renderTasks();
    });

    actions.appendChild(deleteButton);

    li.append(info, actions);
    taskList.appendChild(li);
  });
}

// Add task
function handleAddTask(): void {
  const title = titleInput.value.trim();

  if (title === "") {
    alert("Please enter a task!");
    return;
  }

  tasks = addTask(tasks, title);
  titleInput.value = "";

  renderTasks();
}

// Add button click
addButton.addEventListener("click", handleAddTask);

// Enter key also adds a task
titleInput.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    handleAddTask();
  }
});

// Filter buttons
filterButtons.forEach((button: HTMLButtonElement) => {
  button.addEventListener("click", () => {
    const selectedStatus = button.dataset.status;

    if (
      selectedStatus === "all" ||
      selectedStatus === "todo" ||
      selectedStatus === "in-progress" ||
      selectedStatus === "done"
    ) {
      currentFilter = selectedStatus;
    }

    filterButtons.forEach((filterButton: HTMLButtonElement) => {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
  });
});

// Initial rendering
renderTasks();
