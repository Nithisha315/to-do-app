const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const displayBtn = document.getElementById("displayBtn");
const taskList = document.getElementById("taskList");

const toast = document.getElementById("toast");
const popup = document.getElementById("popup");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let editId = null;
let deleteId = null;

// ---------------- Toast ----------------

function showToast(message) {

    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2000);

}

// ---------------- Display ----------------

function displayTasks() {

    fetch("http://localhost:3000/tasks")
    .then(res => res.json())
    .then(data => {

        taskList.innerHTML = "";

        if(data.length === 0){

            taskList.innerHTML = "<li>No Tasks Available</li>";
            return;

        }

        data.forEach(task => {

            const li = document.createElement("li");

            li.innerHTML = `
                <span>${task.task}</span>

                <div class="actions">
                    <button class="edit">Edit</button>
                    <button class="delete">Delete</button>
                </div>
            `;

            // Edit

            li.querySelector(".edit").onclick = function(){

                taskInput.value = task.task;

                editId = task.id;

                addBtn.innerText = "Update Task";

            };

            // Delete

            li.querySelector(".delete").onclick = function(){

                deleteId = task.id;

                popup.style.display = "flex";

            };

            taskList.appendChild(li);

        });

    });

}

// ---------------- Add / Update ----------------

addBtn.addEventListener("click", function(){

    const task = taskInput.value.trim();

    if(task === ""){

        showToast("Please Enter a Task");
        return;

    }

    // ADD

    if(editId === null){

        fetch("http://localhost:3000/tasks",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                task:task
            })

        })
        .then(res=>res.json())
        .then(data=>{

            showToast(data.message);

            taskInput.value="";

            displayTasks();

        });

    }

    // UPDATE

    else{

        fetch("http://localhost:3000/tasks/"+editId,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                task:task
            })

        })
        .then(res=>res.json())
        .then(data=>{

            showToast(data.message);

            taskInput.value="";

            editId=null;

            addBtn.innerText="Add Task";

            displayTasks();

        });

    }

});

// ---------------- Display Button ----------------

displayBtn.addEventListener("click",displayTasks);

// ---------------- Delete ----------------

yesBtn.onclick=function(){

    fetch("http://localhost:3000/tasks/"+deleteId,{

        method:"DELETE"

    })
    .then(res=>res.json())
    .then(data=>{

        showToast(data.message);

        popup.style.display="none";

        displayTasks();

    });

};

// ---------------- Cancel ----------------

noBtn.onclick=function(){

    popup.style.display="none";

};