typed = new Typed(".spanning",{
    strings:["ORGANIZE YOUR SPACE","MAGANGE TIME","PRIORITISE AND FOCUS"],
    typeSpeed:60,backSpeed:30,
    loop:true,
})
let userinputtask=document.getElementById("userinputtask");
let addtaskbutton=document.getElementById("addtask");
let container=document.getElementById("container");


"labelid";
    newlabeltask.textContent=newtask;

    newchecktaskcontainer.appendChild(newcheckbox);
    newchecktaskcontainer.appendChild(newlabeltask);

    let fulltaskcontainer=document.createElement("div");
    fulltaskcontainer.id="fulltaskid";
    container.appendChild(fulltaskcontainer);
    fulltaskcontainer.appendChild(newchecktaskcontainer);

    let editbutton=document.createElement("button");
    editbutton.id="editbutton";
    editbutton.textContent="EDIT";
    fulltaskcontainer.appendChild(editbutton);
    editbutton.classList.add("btn","btn-primary");


    //accepts an optional 'taskText' argument
function addtask(taskText) { 
    // If taskText is provided, use it. Otherwise, get it from the input box.
    let newtask = taskText ? taskText : userinputtask.value;

    if (newtask === "") {
        alert("Please add the task");
        return;
    }

    // --- Main container for the whole task row ---
    let fulltaskcontainer = document.createElement("div");
    fulltaskcontainer.id = "fulltaskid";
    container.appendChild(fulltaskcontainer);

    // --- Container for checkbox and the task text/input ---
    let newchecktaskcontainer = document.createElement("div");
    newchecktaskcontainer.id = "newchecktaskid";
    fulltaskcontainer.appendChild(newchecktaskcontainer);

    // --- Checkbox ---
    let newcheckbox = document.createElement("input");
    newcheckbox.type = "checkbox";
    newchecktaskcontainer.appendChild(newcheckbox);
    
    // --- Task Label ---
    let newlabeltask = document.createElement("label");
    newlabeltask.textContent = newtask;
    newlabeltask.id = "labelid";
    newchecktaskcontainer.appendChild(newlabeltask);

    // --- Edit Button ---
    let editbutton = document.createElement("button");
    editbutton.textContent = "EDIT";
    editbutton.id = "editbutton";
    editbutton.classList.add("btn", "btn-primary");
    fulltaskcontainer.appendChild(editbutton);

    // --- Save Button ---
    let savebutton = document.createElement("button");
    savebutton.textContent = "SAVE";
    savebutton.id = "savebutton";
    savebutton.classList.add("btn", "btn-primary");
    fulltaskcontainer.appendChild(savebutton);
    
    // --- Trash Icon ---
    let delicon = document.createElement("i");
    delicon.classList.add("bi", "bi-trash");
    fulltaskcontainer.appendChild(delicon);

    delicon.addEventListener("click", function() {
        this.parentElement.remove();
        saveTasks(); // Also save when deleting a task
    });

    // Clear input only if we are adding a new task from the input box
    if (!taskText) {
        userinputtask.value = "";
    }

    newcheckbox.addEventListener("change", function() {
        if (this.checked) {
            newchecktaskcontainer.style.backgroundColor = "lightgreen";
        } else {
            newchecktaskcontainer.style.backgroundColor = null;
        }
    });

    editbutton.addEventListener("click", function() {
        newlabeltask.style.display = "none";
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = newlabeltask.textContent;
        editInput.classList.add('form-control');
        const doneButton = document.createElement('button');
        doneButton.textContent = 'DONE';
        doneButton.classList.add('btn', 'btn-success', 'btn-sm');
        newchecktaskcontainer.appendChild(editInput);
        newchecktaskcontainer.appendChild(doneButton);
        editbutton.style.display = 'none';
        savebutton.style.display = 'none';
        doneButton.addEventListener('click', function() {
            newlabeltask.textContent = editInput.value;
            newlabeltask.style.display = "";
            editbutton.style.display = "";
            savebutton.style.display = "";
            editInput.remove();
            doneButton.remove();
            saveTasks(); // Save the new text after editing
        });
    });

    // --- NEW: Add event listener to the SAVE button ---
    savebutton.addEventListener('click', function() {
        saveTasks();
        alert("Your tasks have been saved!"); // Optional: give user feedback
    });
}


// MODIFIED: Now accepts an optional 'taskText' argument
function addtask(taskText) { 
    // If taskText is provided, use it. Otherwise, get it from the input box.
    let newtask = taskText ? taskText : userinputtask.value;

    if (newtask === "") {
        alert("Please add the task");
        return;
    }

    // --- Main container for the whole task row ---
    let fulltaskcontainer = document.createElement("div");
    fulltaskcontainer.id = "fulltaskid";
    container.appendChild(fulltaskcontainer);

    // --- Container for checkbox and the task text/input ---
    let newchecktaskcontainer = document.createElement("div");
    newchecktaskcontainer.id = "newchecktaskid";
    fulltaskcontainer.appendChild(newchecktaskcontainer);

    // --- Checkbox ---
    let newcheckbox = document.createElement("input");
    newcheckbox.type = "checkbox";
    newchecktaskcontainer.appendChild(newcheckbox);
    
    // --- Task Label ---
    let newlabeltask = document.createElement("label");
    newlabeltask.textContent = newtask;
    newlabeltask.id = "labelid";
    newchecktaskcontainer.appendChild(newlabeltask);

    // --- Edit Button ---
    let editbutton = document.createElement("button");
    editbutton.textContent = "EDIT";
    editbutton.id = "editbutton";
    editbutton.classList.add("btn", "btn-primary");
    fulltaskcontainer.appendChild(editbutton);

    // --- Save Button ---
    let savebutton = document.createElement("button");
    savebutton.textContent = "SAVE";
    savebutton.id = "savebutton";
    savebutton.classList.add("btn", "btn-primary");
    fulltaskcontainer.appendChild(savebutton);
    
    // --- Trash Icon ---
    let delicon = document.createElement("i");
    delicon.classList.add("bi", "bi-trash");
    fulltaskcontainer.appendChild(delicon);

    delicon.addEventListener("click", function() {
        this.parentElement.remove();
        saveTasks(); // Also save when deleting a task
    });

    // Clear input only if we are adding a new task from the input box
    if (!taskText) {
        userinputtask.value = "";
    }

    newcheckbox.addEventListener("change", function() {
        if (this.checked) {
            newchecktaskcontainer.style.backgroundColor = "lightgreen";
        } else {
            newchecktaskcontainer.style.backgroundColor = null;
        }
    });

    editbutton.addEventListener("click", function() {
        newlabeltask.style.display = "none";
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = newlabeltask.textContent;
        editInput.classList.add('form-control');
        const doneButton = document.createElement('button');
        doneButton.textContent = 'DONE';
        doneButton.classList.add('btn', 'btn-success', 'btn-sm');
        newchecktaskcontainer.appendChild(editInput);
        newchecktaskcontainer.appendChild(doneButton);
        editbutton.style.display = 'none';
        savebutton.style.display = 'none';
        doneButton.addEventListener('click', function() {
            newlabeltask.textContent = editInput.value;
            newlabeltask.style.display = "";
            editbutton.style.display = "";
            savebutton.style.display = "";
            editInput.remove();
            doneButton.remove();
            saveTasks(); // Save the new text after editing
        });
    });

    // --- NEW: Add event listener to the SAVE button ---
    savebutton.addEventListener('click', function() {
        saveTasks();
        alert("Your tasks have been saved!"); // Optional: give user feedback
    });
}
loadTasks()
