//array for all tasks
var tasks = [];

//add task
function addTask() {
  //get values from input fiels
  var name = document.getElementById("task-name").value;
  var category = document.getElementById("task-category").value;
  var deadline = document.getElementById("task-deadline").value;
  var status = document.getElementById("task-status").value;

  //compare against current date to check if task overdue
  if (deadline !== "") {
    var today = new Date().toISOString().split("T")[0];
    if (deadline < today) {
      status = "Overdue";
    }
  }

  //create new task and add to array
  var newTask = {
    name: name,
    category: category,
    deadline: deadline,
    status: status
  };

  tasks.push(newTask);

  //clear fields for next task
  document.getElementById("task-name").value = "";
  document.getElementById("task-deadline").value = "";

  //refresh list
  displayTasks();
}

//update status and refresh list
function updateStatus(index, newStatus) {
  tasks[index].status = newStatus;
  displayTasks();
}

//display task list
function displayTasks() {
  var list = document.getElementById("task-list");
  var filterStatus = document.getElementById("filter-status").value;
  var filterCategory = document.getElementById("filter-category").value;

  //clear current list
  list.innerHTML = "";

  //loop through every task
  for (var i = 0; i < tasks.length; i++) {
    var task = tasks[i];

    //skip tasks outside of filters
    if (filterStatus !== "All" && task.status !== filterStatus) {
      continue;
    }
    if (filterCategory !== "All" && task.category !== filterCategory) {
      continue;
    }

    //add badge based on status
    var badgeClass = "";
    if (task.status === "In Progress") badgeClass = "badge-in-progress";
    if (task.status === "Completed") badgeClass = "badge-completed";
    if (task.status === "Overdue") badgeClass = "badge-overdue";
    if (task.status === "Not Started") badgeClass = "badge-not-started";

    //format the deadline (show a dash if there is none)
    var deadlineText = task.deadline !== "" ? task.deadline : "No deadline";

    //build HTML
    var taskHTML =
      "<li class='task-item'>" +
      "<div class='task-info'>" +
      "<div class='task-name'>" + task.name +
      "<span class='status-badge " + badgeClass + "'>" + task.status + "</span>" +
      "</div>" +
      "<div class='task-details'>Category: " + task.category + " //// Deadline: " + deadlineText + "</div>" +
      "</div>" +
      "<div class='task-controls'>" +
      "<select onchange='updateStatus(" + i + ", this.value)'>" +
      "<option" + (task.status === "Not Started" ? " selected" : "") + ">Not Started</option>" +
      "<option" + (task.status === "In Progress" ? " selected" : "") + ">In Progress</option>" +
      "<option" + (task.status === "Completed" ? " selected" : "") + ">Completed</option>" +
      "<option" + (task.status === "Overdue" ? " selected" : "") + ">Overdue</option>" +
      "</select>" +
      "</div>" +
      "</li>";

    list.innerHTML += taskHTML;
  }
}