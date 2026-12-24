document.addEventListener("DOMContentLoaded", () => {
  let todoInput = document.querySelector("#todo-input");
  let addTaskBtn = document.querySelector("#add-task-btn");
  let todoList = document.querySelector("#todo-list");
  let alertText = document.querySelector("h4");

  let tasksArr = JSON.parse(localStorage.getItem("tasks")) || [];

  tasksArr.forEach((task) => {
    renderTask(task)
  });

  addTaskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") {
      alertText.style.display = "block";
    } else {
      const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
      };

      tasksArr.push(newTask);
      saveTask();
      renderTask(newTask)
      todoInput.value = ""; // clear input

      console.log(tasksArr);
    }
  });

  function renderTask(task) {
    const li = document.createElement('li')
    li.setAttribute('data-id',task.id)
    if(task.completed){
        li.classList.add('completed')
    }
    li.innerHTML = `<span> ${task.text} </span>
    <button> delete </button>`;

    li.addEventListener('click',(e) =>{
        if(e.target.tagName === 'BUTTON')return;
        task.completed = !task.completed
        li.classList.toggle('completed')
        saveTask()

    });
    
    li.querySelector('button').addEventListener('click',(e)=>{
        e.stopPropagation() // prevent toggle from firing
        tasksArr = tasksArr.filter(t => t.id !== task.id)
        li.remove()
        saveTask()
    })

    todoList.appendChild(li)
  }

  function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasksArr));
  }
});
