/* =========================================================
   TaskFlow – Student Task Manager
   Final version (Labs 1–5)
   ========================================================= */

// ===== Get page elements =====
const taskInput      = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const addBtn         = document.getElementById("addBtn");
const taskList       = document.getElementById("taskList");
const taskCount      = document.getElementById("taskCount");
const warning        = document.getElementById("warning");

let nextId = 4; // the page starts with 3 example tasks


/**
 * Adds a new task from the input box.
 * Shows a warning instead if the input is empty.
 */
function addTask() {
    const text = taskInput.value.trim(); // remove extra spaces

    // Prevent empty tasks
    if (text === "") {
        showWarning("⚠ Please enter a task before clicking Add Task.");
        return;
    }

    const newTask = createTaskElement(text, prioritySelect.value);
    taskList.appendChild(newTask);

    // Reset the form for the next task
    taskInput.value = "";
    prioritySelect.value = "medium";
    hideWarning();
    updateTaskCount();
    taskInput.focus();
}


/**
 * Builds one <li> task item with a checkbox, label and priority badge.
 */
function createTaskElement(text, priority) {
    const li = document.createElement("li");
    li.className = "task-item new";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "task" + nextId;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = text;   // textContent keeps user text safe

    const badge = document.createElement("span");
    badge.className = "badge " + priority;
    badge.textContent = priority.charAt(0).toUpperCase() + priority.slice(1);

    li.append(checkbox, label, badge);
    nextId++;
    return li;
}


/**
 * Marks a task as completed (or not completed) when its checkbox changes.
 */
function toggleComplete(checkbox) {
    const taskItem = checkbox.closest(".task-item");
    taskItem.classList.toggle("completed", checkbox.checked);
    updateTaskCount();
}


/**
 * Updates the "x of y pending" counter.
 */
function updateTaskCount() {
    const total   = taskList.querySelectorAll(".task-item").length;
    const done    = taskList.querySelectorAll(".task-item.completed").length;
    const pending = total - done;

    if (total === 0) {
        taskCount.textContent = "No tasks";
    } else if (pending === 0) {
        taskCount.textContent = "All " + total + " done 🎉";
    } else {
        taskCount.textContent = pending + " of " + total + " pending";
    }
}


/** Shows the warning message and highlights the input. */
function showWarning(message) {
    warning.textContent = message;
    warning.classList.add("show");
    taskInput.classList.add("error");
    taskInput.focus();
}


/** Hides the warning message. */
function hideWarning() {
    warning.classList.remove("show");
    taskInput.classList.remove("error");
}


// ===== Event listeners =====

// Click "Add Task"
addBtn.addEventListener("click", addTask);

// Press Enter inside the input box
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Hide the warning as soon as the user starts typing
taskInput.addEventListener("input", hideWarning);

// One listener on the list handles every checkbox,
// including tasks added later (event delegation)
taskList.addEventListener("change", function (event) {
    if (event.target.type === "checkbox") {
        toggleComplete(event.target);
    }
});

// Set the correct counter when the page loads
updateTaskCount();
