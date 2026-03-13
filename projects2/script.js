function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") {
    alert("Enter a task");
    return;
  }

  let li = document.createElement("li");

  li.className = "flex justify-between bg-gray-200 p-2 mb-2 rounded";

  li.innerHTML = `
<span onclick="completeTask(this)" class="cursor-pointer">${task}</span>
<button onclick="deleteTask(this)" class="text-red-500">X</button>
`;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}

function completeTask(task) {
  task.classList.toggle("line-through");
}
