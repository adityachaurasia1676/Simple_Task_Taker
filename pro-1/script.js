
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("Add");
const taskList = document.getElementById("taskList");

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.className = "task-text";
    span.textContent = taskText;

    li.appendChild(span);

    taskList.appendChild(li);

    taskInput.value = "";
}



connectDB();

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});
