//Get elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addbtn");
const taskList = document.getElementById("tasklist");

addBtn.addEventListener('click', addTask);

function addTask (){
    const addText = taskInput.value.trim();
    if(addText === ""){
        alert("PLEASE ENTER A TASK!");
        return;
    }

//create <li>
const li = document.createElement("li");
const span = document.createElement("span");
span.textContent = addText;

//create div
const btnDiv = document.createElement("div");
btnDiv.classList.add("task-buttons");

//create edit button
const editBtn = document.createElement("button");
editBtn.innerHTML = '<i class="fa-solid fa-file-pen"></i>';
editBtn.classList.add("edit-btn");
editBtn.onclick = () => editTask(span);


//creat delete button
 const deleteBtn = document.createElement("button");
 deleteBtn.innerHTML = '<i class="fa-sharp-duotone fa-solid fa-trash"></i>';
deleteBtn.classList.add("delete-btn");
deleteBtn.onclick = () => li.remove();

btnDiv.appendChild(editBtn);
btnDiv.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(btnDiv);
taskList.appendChild(li);

taskInput.value = "";
}

function editTask(span){
    const newText = prompt("Edit your task:",span.textContent);
    if(newText !== null && newText.trim() !== ""){
        span.textContent = newText.trim();
    }

}
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});