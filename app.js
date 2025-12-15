 const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");
    const emptyMsg = document.getElementById("emptyMsg");
    const totalCount = document.getElementById("totalCount");
    const completedCount = document.getElementById("completedCount");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function updateCounters() {
      totalCount.textContent = tasks.length;
      completedCount.textContent = tasks.filter(t => t.completed).length;
    }

    function renderTasks() {
      taskList.innerHTML = "";

      if (tasks.length === 0) {
        emptyMsg.style.display = "block";
      } else {
        emptyMsg.style.display = "none";
      }

      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task" + (task.completed ? " completed" : "");

        li.innerHTML = `
          <label>
            <input type="checkbox" ${task.completed ? "checked" : ""}>
            <span>${task.text}</span>
          </label>
          <button class="delete-btn" aria-label="Delete task">✖</button>
        `;

        // Toggle completed
        li.querySelector("input").addEventListener("change", () => {
          tasks[index].completed = !tasks[index].completed;
          saveTasks();
          renderTasks();
          updateCounters();
        });

        // Delete task
        li.querySelector(".delete-btn").addEventListener("click", () => {
          tasks.splice(index, 1);
          saveTasks();
          renderTasks();
          updateCounters();
        });

        taskList.appendChild(li);
      });
    }

    function addTask() {
      const text = taskInput.value.trim();
      if (text === "") return;

      tasks.push({ text, completed: false });
      taskInput.value = "";
      saveTasks();
      renderTasks();
      updateCounters();
    }

    addTaskBtn.addEventListener("click", addTask);

    taskInput.addEventListener("keydown", e => {
      if (e.key === "Enter") addTask();
    });

    // Initial render
    renderTasks();
    updateCounters();