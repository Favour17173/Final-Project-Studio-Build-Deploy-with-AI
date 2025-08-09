document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("task-input");
    const addBtn = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task.text, task.completed, false));

    function saveTasks() {
        const taskData = [];
        document.querySelectorAll("#task-list li").forEach(li => {
            taskData.push({
                text: li.querySelector("span").textContent,
                completed: li.classList.contains("completed")
            });
        });
        localStorage.setItem("tasks", JSON.stringify(taskData));
    }

    function createTask(taskText, completed = false, save = true) {
        const li = document.createElement("li");

        // Task text inside span (to avoid delete button issues)
        const span = document.createElement("span");
        span.textContent = taskText;
        li.appendChild(span);

        // Mark complete on click
        span.addEventListener("click", () => {
            li.classList.toggle("completed");
            saveTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            li.classList.add("task-exit");
            setTimeout(() => {
                li.remove();
                saveTasks();
            }, 300);
        });

        li.appendChild(deleteBtn);

        if (completed) li.classList.add("completed");

        // Add animation for entering
        li.classList.add("task-enter");
        taskList.appendChild(li);
        requestAnimationFrame(() => {
            li.classList.add("task-enter-active");
        });

        if (save) saveTasks();
    }

    addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText) {
            createTask(taskText);
            taskInput.value = "";
        }
    });

    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addBtn.click();
        }
    });
});
