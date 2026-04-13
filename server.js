const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let students = [];
let id = 1;

// Add student
app.post("/add", (req, res) => {
  students.push({ id: id++, name: req.body.name, status: "Absent" });
  res.send("Added");
});

// Get students
app.get("/students", (req, res) => {
  res.json(students);
});

// Toggle attendance
app.put("/mark/:id", (req, res) => {
  students = students.map(s =>
    s.id == req.params.id
      ? { ...s, status: s.status === "Present" ? "Absent" : "Present" }
      : s
  );
  res.send("Updated");
});

// Delete
app.delete("/delete/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));