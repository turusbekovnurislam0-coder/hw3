let taskInp = document.getElementById("taskInp");
let taskBtn = document.getElementById("taskBtn");
let listTasks = document.getElementById("listTasks");

taskBtn.onclick = () => {
  let text = taskInp.value.trim();

  if (text) {
    let li = document.createElement("li");
    let p = document.createElement("p");
    let deleteBtn = document.createElement("button");
    let editBtn = document.createElement("button");

    p.textContent = text;
    deleteBtn.textContent = "Удалить";
    editBtn.textContent = "Изменить";

    deleteBtn.classList.add("delete-btn");
    editBtn.classList.add("edit-btn");

    li.appendChild(p);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    listTasks.appendChild(li);
    taskInp.value = "";

    deleteBtn.onclick = () => {
      li.remove();
    };

    editBtn.onclick = () => {
      if (editBtn.textContent === "Изменить") {
        let input = document.createElement("input");
        input.type = "text";
        input.value = p.textContent;
        input.classList.add("edit-input");

        li.insertBefore(input, editBtn);
        li.removeChild(p);
        editBtn.textContent = "Сохранить";
      } else {
        let input = li.querySelector(".edit-input");
        if (input && input.value.trim() !== "") {
          p.textContent = input.value.trim();
          li.insertBefore(p, editBtn);
          li.removeChild(input);
          editBtn.textContent = "Изменить";
        }
      }
    };
  }
};