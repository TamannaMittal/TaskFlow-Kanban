
 // =====================================
 // 1. TASK DATA + LOCAL STORAGE
 // =====================================

const STORAGE_KEY = "taskflow-tasks";

let tasks = [];

function loadTasks() {

    try {

        const savedTasks = localStorage.getItem(STORAGE_KEY);

        if (savedTasks !== null) {

            tasks = JSON.parse(savedTasks);

            if (!Array.isArray(tasks)) {
                tasks = [];
            }

        } else {

            tasks = [
                {
                    id: 1,
                    title: "Complete HTML Structure",
                    priority: "high",
                    status: "todo"
                },
                {
                    id: 2,
                    title: "Design Dashboard UI",
                    priority: "medium",
                    status: "doing"
                },
                {
                    id: 3,
                    title: "Create README File",
                    priority: "low",
                    status: "done"
                }
            ];

        }

    } catch (error) {

        console.error("Error loading tasks:", error);

        tasks = [];

    }

}

function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error("Error saving tasks:", error);

        alert("Unable to save tasks. Please check your browser storage.");

    }

}

loadTasks();


// =====================================
// 2. BOARD SETTINGS
// =====================================

const statuses = ["todo", "doing", "done"];

const columns = {
    todo: document.getElementById("todo-tasks"),
    doing: document.getElementById("doing-tasks"),
    done: document.getElementById("done-tasks")
};

const taskForm = document.getElementById("task-form");

const titleInput = document.getElementById("task-title");

const priorityInput = document.getElementById("task-priority");

const searchInput = document.querySelector(".search-box input");

const board = document.querySelector(".kanban-board");

const importButton = document.getElementById("import-tasks-btn");

const importMessage = document.getElementById("import-message");


// =====================================
// 3. CREATE TASK CARD
// =====================================

function createTaskCard(task) {

    const card = document.createElement("article");

    card.className = "task-card";

    // Priority
    const priority = document.createElement("span");

    priority.className = `priority priority-${task.priority}`;

    const priorityNames = {
        high: "High Priority",
        medium: "Medium Priority",
        low: "Low Priority"
    };

    priority.textContent =
        priorityNames[task.priority] || "Medium Priority";

    // Task Title
    const title = document.createElement("h4");

    title.textContent = task.title;

    // Action Buttons Container
    const actions = document.createElement("div");

    actions.className = "task-card-actions";

    // Move Left Button
    const leftButton = document.createElement("button");

    leftButton.type = "button";

    leftButton.dataset.action = "move-left";

    leftButton.dataset.id = task.id;

    leftButton.title = "Move left";

    leftButton.setAttribute("aria-label", "Move task left");

    leftButton.innerHTML =
        '<i class="fa-solid fa-arrow-left"></i>';

    leftButton.disabled = task.status === "todo";

    // Move Right Button
    const rightButton = document.createElement("button");

    rightButton.type = "button";

    rightButton.dataset.action = "move-right";

    rightButton.dataset.id = task.id;

    rightButton.title = "Move right";

    rightButton.setAttribute("aria-label", "Move task right");

    rightButton.innerHTML =
        '<i class="fa-solid fa-arrow-right"></i>';

    rightButton.disabled = task.status === "done";

    // Edit Button
    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.dataset.action = "edit";

    editButton.dataset.id = task.id;

    editButton.title = "Edit task";

    editButton.setAttribute("aria-label", "Edit task");

    editButton.innerHTML =
        '<i class="fa-solid fa-pen-to-square"></i>';

    // Delete Button
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.dataset.action = "delete";

    deleteButton.dataset.id = task.id;

    deleteButton.innerHTML =
        '<i class="fa-solid fa-trash"></i> Delete';

    // Append Buttons
    actions.append(
        leftButton,
        rightButton,
        editButton,
        deleteButton
    );

    card.append(priority, title, actions);

    return card;

}


// =====================================
// 4. RENDER TASKS
// =====================================

function render() {

    // Clear All Columns
    Object.values(columns).forEach(column => {

        column.innerHTML = "";

    });

    // Search Filter
    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const visibleTasks = tasks.filter(task =>

        task.title.toLowerCase().includes(searchTerm)

    );

    // Display Tasks
    visibleTasks.forEach(task => {

        const card = createTaskCard(task);

        if (columns[task.status]) {

            columns[task.status].appendChild(card);

        }

    });

    // Empty Column Messages
    Object.entries(columns).forEach(([status, column]) => {

        if (column.children.length === 0) {

            const message = document.createElement("p");

            message.className = "empty-message";

            message.textContent = searchTerm
                ? "No matching tasks found."
                : "No tasks here yet.";

            column.appendChild(message);

        }

    });

    updateDashboard();

}


// =====================================
// 5. UPDATE DASHBOARD
// =====================================

function updateDashboard() {

    const todoTasks = tasks.filter(
        task => task.status === "todo"
    ).length;

    const doingTasks = tasks.filter(
        task => task.status === "doing"
    ).length;

    const doneTasks = tasks.filter(
        task => task.status === "done"
    ).length;

    const totalTasks = tasks.length;

    // Column Counts
    document.getElementById("todo-count").textContent =
        todoTasks;

    document.getElementById("doing-count").textContent =
        doingTasks;

    document.getElementById("done-count").textContent =
        doneTasks;

    // Statistics Cards
    document.getElementById("total-count").textContent =
        String(totalTasks).padStart(2, "0");

    document.getElementById("todo-stat").textContent =
        String(todoTasks).padStart(2, "0");

    document.getElementById("doing-stat").textContent =
        String(doingTasks).padStart(2, "0");

    document.getElementById("done-stat").textContent =
        String(doneTasks).padStart(2, "0");

    // Quick Overview
    document.getElementById("overview-todo").textContent =
        String(todoTasks).padStart(2, "0");

    document.getElementById("overview-doing").textContent =
        String(doingTasks).padStart(2, "0");

    document.getElementById("overview-done").textContent =
        String(doneTasks).padStart(2, "0");

    // Chart Legend Counts
    document.getElementById("chart-todo").textContent =
        String(todoTasks).padStart(2, "0");

    document.getElementById("chart-doing").textContent =
        String(doingTasks).padStart(2, "0");

    document.getElementById("chart-done").textContent =
        String(doneTasks).padStart(2, "0");

    // Completion Percentage
    const completionRate = totalTasks === 0
        ? 0
        : Math.round((doneTasks / totalTasks) * 100);

    document.getElementById("completion-rate").textContent =
        completionRate + "%";

    // Donut Chart
    const todoPercentage = totalTasks === 0
        ? 0
        : (todoTasks / totalTasks) * 100;

    const doingPercentage = totalTasks === 0
        ? 0
        : (doingTasks / totalTasks) * 100;

    const todoEnd = todoPercentage;

    const doingEnd = todoPercentage + doingPercentage;

    const chart = document.getElementById("completion-chart");

    chart.style.background = totalTasks === 0
        ? "#eeeef2"
        : `conic-gradient(
            #f4b05e 0% ${todoEnd}%,
            #63a5df ${todoEnd}% ${doingEnd}%,
            #8061dc ${doingEnd}% 100%
        )`;

}


// =====================================
// 6. ADD NEW TASK
// =====================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();

    const priority = priorityInput.value;

    if (title === "") {

        alert("Please enter a task title.");

        titleInput.focus();

        return;

    }

    if (!priority) {

        alert("Please select a priority.");

        priorityInput.focus();

        return;

    }

    const newTask = {

        id: Date.now(),

        title: title,

        priority: priority,

        status: "todo"

    };

    tasks.push(newTask);

    saveTasks();

    taskForm.reset();

    render();

});


// =====================================
// 7. EVENT DELEGATION
// =====================================

board.addEventListener("click", function(event) {

    const button = event.target.closest(
        "button[data-action]"
    );

    if (!button || button.disabled) return;

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;

    const task = tasks.find(
        item => item.id === taskId
    );

    if (!task) return;

    const currentIndex = statuses.indexOf(task.status);

    // MOVE LEFT
    if (action === "move-left") {

        if (currentIndex > 0) {

            task.status = statuses[currentIndex - 1];

        }

    }

    // MOVE RIGHT
    else if (action === "move-right") {

        if (currentIndex < statuses.length - 1) {

            task.status = statuses[currentIndex + 1];

        }

    }

    // EDIT TASK
    else if (action === "edit") {

        const updatedTitle = prompt(
            "Enter the updated task title:",
            task.title
        );

        if (updatedTitle === null) return;

        if (updatedTitle.trim() === "") {

            alert("Task title cannot be empty.");

            return;

        }

        task.title = updatedTitle.trim();

    }

    // DELETE TASK
    else if (action === "delete") {

        const confirmDelete = confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmDelete) return;

        tasks = tasks.filter(
            item => item.id !== taskId
        );

    }

    saveTasks();

    render();

});


// =====================================
// 8. SEARCH TASKS
// =====================================

searchInput.addEventListener("input", function() {

    render();

});


// =====================================
// 9. IMPORT SAMPLE TASKS FROM API
// =====================================

importButton.addEventListener("click", async function() {

    // Loading state
    importButton.disabled = true;

    importButton.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Importing...';

    importMessage.textContent = "";

    importMessage.style.color = "#555";

    try {

        // Fetch API Data
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        // Check Response
        if (!response.ok) {

            throw new Error("Unable to fetch sample tasks.");

        }

        // Convert Response to JSON
        const data = await response.json();

        // Validate API Data
        if (!Array.isArray(data) || data.length === 0) {

            throw new Error("No sample tasks were received.");

        }

        // Convert API Data into TaskFlow Format
        const importedTasks = data.map(item => {

            return {

                id: Date.now() + item.id,

                title: item.title,

                priority: "medium",

                status: item.completed ? "done" : "todo"

            };

        });

        // Add Imported Tasks
        tasks.push(...importedTasks);

        // Save Imported Tasks
        saveTasks();

        // Update Board
        render();

        // Success Message
        importMessage.textContent =
            `${importedTasks.length} sample tasks imported successfully!`;

        importMessage.style.color = "green";

    } catch (error) {

        console.error("Import Error:", error);

        importMessage.textContent =
            "Unable to import tasks. Please check your internet connection and try again.";

        importMessage.style.color = "red";

    } finally {

        // Restore Button
        importButton.disabled = false;

        importButton.innerHTML =
            '<i class="fa-solid fa-cloud-arrow-down"></i> Import Sample Tasks';

    }

});


// =====================================
// 10. INITIAL RENDER
// =====================================

render();
