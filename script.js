let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// Load saved tasks when page opens
window.onload = loadTasks;

addBtn.addEventListener("click", function () {
    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    addTask(task);
    saveTasks();
    taskInput.value = "";
});

// Function to add task
function addTask(taskText, completed = false) {
    let li = document.createElement("li");
    li.textContent = taskText;

    // Completed toggle
    if (completed) {
        li.classList.add("completed");
    }

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "5px";

    deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// Save tasks to local storage
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    if (tasks) {
        tasks.forEach(task => {
            addTask(task.text, task.completed);
        });
    }
}
