let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Enter a task");
        return;
    }

    tasks.push(text);
    input.value = "";

    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    const newTask = prompt("Edit task:", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {
        tasks[index] = newTask;
        renderTasks();
    }
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            <span>${task}</span>
            <div>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(div);
    });
}








function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

function generatePalette() {
    const palette = document.getElementById("palette");
    palette.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const color = getRandomColor();

        const box = document.createElement("div");
        box.className = "color-box";
        box.style.backgroundColor = color;
        box.textContent = color;

        box.addEventListener("click", () => {
            navigator.clipboard.writeText(color);
            alert(`${color} copied!`);
        });

        palette.appendChild(box);
    }
}

generatePalette();










function createTable() {
    const data = [
        [1, "John Doe", "Developer", "Active"],
        [2, "Jane Smith", "Designer", "Pending"],
        [3, "Bob Johnson", "Manager", "Active"],
        [4, "Alice Brown", "QA Engineer", "Inactive"]
    ];

    const headers = ["ID", "Name", "Role", "Status"];

    const container = document.getElementById("tableContainer");
    container.innerHTML = "";

    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    headers.forEach(header => {
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    data.forEach(rowData => {
        const row = document.createElement("tr");

        rowData.forEach(cellData => {
            const td = document.createElement("td");
            td.textContent = cellData;
            row.appendChild(td);
        });

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.appendChild(table);
}