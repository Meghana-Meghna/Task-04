const taskList = document.getElementById("taskList");

function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.className = "task-item";

    const taskContent = document.createElement("span");
    taskContent.innerHTML =
        `<strong>${taskText}</strong><br>
         Date: ${taskDate.value || "Not Set"} |
         Time: ${taskTime.value || "Not Set"}`;

    const actions = document.createElement("div");
    actions.className = "actions";

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.className = "complete-btn";

    completeBtn.onclick = () => {
        taskContent.classList.toggle("completed");
    };

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";

    editBtn.onclick = () => {

        const updatedTask = prompt(
            "Edit Task",
            taskText
        );

        if(updatedTask){
            taskContent.innerHTML =
                `<strong>${updatedTask}</strong><br>
                 Date: ${taskDate.value || "Not Set"} |
                 Time: ${taskTime.value || "Not Set"}`;
        }
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = () => {
        li.remove();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskContent);
    li.appendChild(actions);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}