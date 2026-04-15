const form = document.getElementById("form");
const list = document.getElementById("list");

let editId = null;

// ADD or UPDATE
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const salary = document.getElementById("salary").value;

    if (editId) {
      await fetch(`http://localhost:5000/employees/update/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, salary })
      });

      editId = null;
    } else {
      await fetch("http://localhost:5000/employees/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, salary })
      });
    }

    form.reset();
    alert("Saved successfully!");
  });
}

// LOAD EMPLOYEES
async function loadEmployees() {
  if (!list) return;

  const res = await fetch("http://localhost:5000/employees");
  const data = await res.json();

  list.innerHTML = "";

  data.forEach(emp => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${emp.name} - ${emp.email} - ${emp.salary}</span>
      <div>
        <button class="edit-btn" onclick="editEmployee('${emp._id}', '${emp.name}', '${emp.email}', '${emp.salary}')">Edit</button>
        <button class="delete-btn" onclick="deleteEmployee('${emp._id}')">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// DELETE
async function deleteEmployee(id) {
  await fetch(`http://localhost:5000/employees/delete/${id}`, {
    method: "DELETE"
  });

  loadEmployees();
}

// EDIT (redirect to form page)
function editEmployee(id, name, email, salary) {
  localStorage.setItem("editId", id);
  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("salary", salary);

  window.location.href = "index.html";
}

// LOAD EDIT DATA WHEN RETURNING TO FORM
if (form && localStorage.getItem("editId")) {
  document.getElementById("name").value = localStorage.getItem("name");
  document.getElementById("email").value = localStorage.getItem("email");
  document.getElementById("salary").value = localStorage.getItem("salary");

  editId = localStorage.getItem("editId");

  localStorage.clear();
}

// LOAD LIST ON PAGE LOAD
loadEmployees();