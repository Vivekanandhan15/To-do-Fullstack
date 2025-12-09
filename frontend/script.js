const API_URL = "http://localhost:8000";


const addButton = document.getElementById("addTask");
const taskInput = document.getElementById("Task");
const dueInput = document.getElementById("Due");
const taskList = document.getElementById("taskList");

function convertTask(t) {
    return {
        id: t.id,
        task: t.Task,
        priority: t.Priority,
        duedate: t.Duedate,
        status: t.Status
    };
}


addButton.addEventListener("click", async function () {
    const taskText = taskInput.value.trim();
    const dueDate = dueInput.value;
    const selectedPriority = document.querySelector('input[name="Priority"]:checked');

    if (taskText === "") return alert("Please enter a task");
    if (!selectedPriority) return alert("Please select a priority");

    const newTask = {
        task: taskText,
        priority: selectedPriority.value,
        duedate: dueDate || new Date().toISOString().split("T")[0],
        status: "Pending"
    };

    const response = await fetch(`${API_URL}/Add_new_task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask)
    });

    const data = await response.json();
    newTask.id = data.task;

    addRowToTable(newTask);


    taskInput.value = "";
    dueInput.value = "";
    selectedPriority.checked = false;
});


function addRowToTable(task) {
    const row = document.createElement("tr");

    const taskCell = document.createElement("td");
    taskCell.textContent = task.task;

    const priorityCell = document.createElement("td");
    priorityCell.textContent = task.priority;
    priorityCell.classList.add(task.priority.toLowerCase());

    const dueCell = document.createElement("td");
    dueCell.textContent = task.duedate;

    const actionCell = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("editbtn");
    editBtn.style.backgroundColor = "#1e90ff";
    editBtn.style.color = "#fff";
    editBtn.style.marginRight = "10px";
    editBtn.onclick = () => editTask(task, row);


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deletebtn");
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.onclick = () => deleteTask(task.id, row);

    actionCell.appendChild(editBtn);
    actionCell.appendChild(deleteBtn);

    row.appendChild(taskCell);
    row.appendChild(priorityCell);
    row.appendChild(dueCell);
    row.appendChild(actionCell);

    taskList.appendChild(row);
}

async function loadTasks() {
    const res = await fetch(`${API_URL}/all_tasks`);
    const tasks = await res.json();
    tasks.forEach(t => addRowToTable(convertTask(t)));
}
window.onload = loadTasks;


async function deleteTask(id, row) {
    const res = await fetch(`${API_URL}/delete_task/${id}`, {
        method: "DELETE"
    });

    const data = await res.json();
    console.log("Deleted:", data);
    row.remove();
}


async function editTask(task, row) {
    taskInput.value = task.task;
    dueInput.value = task.duedate;

    const priorityOption = document.querySelector(
        `input[name="Priority"][value="${task.priority}"]`
    );
    if (priorityOption) priorityOption.checked = true;

    row.remove();

    addButton.onclick = async function () {
        const updatedTask = {
            task: taskInput.value.trim(),
            priority: document.querySelector('input[name="Priority"]:checked').value,
            duedate: dueInput.value,
            status: task.status
        };

        const res = await fetch(`${API_URL}/update_task/${task.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTask)
        });

        const data = await res.json();
        console.log("Updated:", data);

        updatedTask.id = task.id;
        addRowToTable(updatedTask);

        addButton.onclick = null;
    };
}
