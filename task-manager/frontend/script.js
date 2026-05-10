const API = "http://localhost:5000/tasks";

async function addTask() {

    const title = document.getElementById("title").value;

    const description = document.getElementById("description").value;

    if (!title) {

        alert("Please enter title");

        return;
    }

    await fetch(`${API}/add`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            title,
            description
        })
    });

    document.getElementById("title").value = "";

    document.getElementById("description").value = "";

    loadTasks();
}

async function loadTasks() {

    const response = await fetch(API);

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `

        <div class="task-card">

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>Status: ${task.status}</p>

            <button class="complete-btn"
            onclick="completeTask('${task._id}')">

            Complete

            </button>

            <button class="delete-btn"
            onclick="deleteTask('${task._id}')">

            Delete

            </button>

        </div>
        `;
    });
}

async function completeTask(id) {

    await fetch(`${API}/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            status: "Completed"
        })
    });

    loadTasks();
}

async function deleteTask(id) {

    await fetch(`${API}/${id}`, {

        method: "DELETE"
    });

    loadTasks();
}

loadTasks();