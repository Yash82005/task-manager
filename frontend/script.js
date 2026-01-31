const API_URL = "http://localhost:5000/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Load tasks on page load
window.onload = loadTasks;

// Add task
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description })
  });

  taskForm.reset();
  loadTasks();
});

// Fetch tasks
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  taskList.innerHTML = "";
  tasks.forEach(task => {
  const li = document.createElement("li");

  li.innerHTML = `
    <span>
      <strong>${task.title}</strong> - ${task.description || ""}
      <br/>
      Status: <b>${task.status}</b>
    </span>

    <div>
      <button onclick="toggleStatus('${task._id}', '${task.status}')">
        Toggle Status
      </button>
      <button onclick="deleteTask('${task._id}')">Delete</button>
    </div>
  `;

  taskList.appendChild(li);
});

}

// Delete task
async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  loadTasks();
}
// toggle status
async function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  });

  loadTasks();
}

