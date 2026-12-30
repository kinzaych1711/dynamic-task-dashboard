
const API_URL = "http://127.0.0.1:8000";

// HTML elements
const pendingList = document.getElementById("pendingList");
const progressList = document.getElementById("progressList");
const completedList = document.getElementById("completedList");

const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");

const addTaskBtn = document.getElementById("addTaskBtn");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");

const taskId = document.getElementById("taskId");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskStatus = document.getElementById("taskStatus");

const filterStatus = document.getElementById("filterStatus");
const modalTitle = document.getElementById("modalTitle");

let tasks = [];

// Securely display user-entered text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Load tasks from backend
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        tasks = await response.json();

        displayTasks();
        updateStatistics();

    } catch (error) {
        pendingList.innerHTML =
            '<p class="empty-message">Unable to connect to server.</p>';

        progressList.innerHTML = "";
        completedList.innerHTML = "";

        console.error(error);
    }
}

// Display tasks in three columns
function displayTasks() {

    pendingList.innerHTML = "";
    progressList.innerHTML = "";
    completedList.innerHTML = "";

    const selectedStatus = filterStatus.value;

    const filteredTasks = selectedStatus === "All"
        ? tasks
        : tasks.filter(task => task.status === selectedStatus);

    const columns = {
        "Pending": pendingList,
        "In Progress": progressList,
        "Completed": completedList
    };

    filteredTasks.forEach(task => {

        const statusClass = task.status
            .toLowerCase()
            .replace(" ", "-");

        const card = document.createElement("div");

        card.className = "task-card";

        card.innerHTML = `
            <h3>${escapeHTML(task.title)}</h3>

            <p>${escapeHTML(task.description || "No description added.")}</p>

            <span class="status ${statusClass}">
                ${escapeHTML(task.status)}
            </span>

            <div class="task-actions">

                <button class="edit-btn"
                    onclick="editTask(${task.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        columns[task.status].appendChild(card);
    });

    // Show empty messages
    Object.entries(columns).forEach(([status, column]) => {

        if (column.children.length === 0) {
            column.innerHTML =
                `<p class="empty-message">No ${status.toLowerCase()} tasks yet.</p>`;
        }
    });

    // Update column counts
    document.getElementById("pendingCount").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedCount").textContent =
        tasks.filter(task => task.status === "Completed").length;
}


// Update dashboard statistics and progress
function updateStatistics() {

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;

    // Calculate completion percentage
    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    // Update progress bar
    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressCaption").textContent =
        `${completed} out of ${tasks.length} tasks completed`;
}

// Open modal
function openModal() {
    taskModal.classList.add("show");
}

// Close modal
function hideModal() {
    taskModal.classList.remove("show");
    taskForm.reset();
    taskId.value = "";
}

// Add new task button
addTaskBtn.addEventListener("click", () => {

    taskForm.reset();
    taskId.value = "";

    modalTitle.textContent = "Create New Task";

    openModal();
});

// Close modal buttons
closeModal.addEventListener("click", hideModal);
cancelModal.addEventListener("click", hideModal);

// Close modal by clicking outside
taskModal.addEventListener("click", event => {
    if (event.target === taskModal) {
        hideModal();
    }
});

// Close modal using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideModal();
    }
});

// Add or update task
taskForm.addEventListener("submit", async event => {

    event.preventDefault();

    const id = taskId.value;

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        status: taskStatus.value
    };

    if (!taskData.title) {
        alert("Please enter a task title.");
        return;
    }

    try {

        const response = await fetch(
            id
                ? `${API_URL}/tasks/${id}`
                : `${API_URL}/tasks`,
            {
                method: id ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(taskData)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to save task");
        }

        hideModal();

        await loadTasks();

        alert(id
            ? "Task updated successfully!"
            : "Task added successfully!"
        );

    } catch (error) {
        alert("Unable to save task. Please try again.");
        console.error(error);
    }
});

// Edit task
function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    taskId.value = task.id;
    taskTitle.value = task.title;
    taskDescription.value = task.description || "";
    taskStatus.value = task.status;

    modalTitle.textContent = "Edit Task";

    openModal();
}

// Delete task
async function deleteTask(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {

        const response = await fetch(
            `${API_URL}/tasks/${id}`,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        await loadTasks();

        alert("Task deleted successfully!");

    } catch (error) {
        alert("Unable to delete task.");
        console.error(error);
    }
}

// Filter tasks
filterStatus.addEventListener("change", displayTasks);

// Load tasks when dashboard opens
loadTasks();
