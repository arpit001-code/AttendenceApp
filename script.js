async function addStudent() {
  const name = document.getElementById("name").value;

  await fetch("http://localhost:3000/add", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name })
  });

  loadStudents();
}

async function loadStudents() {
  const res = await fetch("http://localhost:3000/students");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(s => {
    list.innerHTML += `
      <li>
        ${s.name} - ${s.status}
        <button onclick="mark(${s.id})">Toggle</button>
        <button onclick="remove(${s.id})">Delete</button>
      </li>`;
  });
}

async function mark(id) {
  await fetch(`http://localhost:3000/mark/${id}`, { method: "PUT" });
  loadStudents();
}

async function remove(id) {
  await fetch(`http://localhost:3000/delete/${id}`, { method: "DELETE" });
  loadStudents();
}

loadStudents();