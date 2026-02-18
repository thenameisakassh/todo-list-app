window.onload = function() {
    showTasks();
};

function getTasksFromStorage() {
    const raw = localStorage.getItem('tasks');
    return raw ? JSON.parse(raw) : [];
}

function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function showTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    const tasks = getTasksFromStorage();
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerText = task;
        const deleteButton = document.createElement('button');
        deleteButton.innerText = 'Delete';
        deleteButton.style.marginLeft = '10px';
        deleteButton.onclick = function() {
            removeTask(index);
        };
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;
    if (taskText.trim() == "") {
        alert("Please enter a task.");
        return;
    }
    const tasks = getTasksFromStorage();
    tasks.push(taskText);
    saveTasksToStorage(tasks);
    input.value = "";
    showTasks();
}

function removeTask(index) {
    const tasks = getTasksFromStorage();
    tasks.splice(index, 1);
    saveTasksToStorage(tasks);
    showTasks();
}