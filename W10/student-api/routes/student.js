// routes/student.js
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Path to JSON file
const dataPath = path.join(__dirname, '../data/students.json');

// Read data
function getStudentData() {
  const jsonData = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(jsonData);
}

// Save data
function saveStudentData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
}

// GET all students
router.get('/', (req, res) => {
  const students = getStudentData();
  res.status(200).json(students);
});

// GET student by ID
router.get('/:id', (req, res) => {
  const students = getStudentData();
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (student) {
    res.status(200).json(student);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// CREATE student
router.post('/', (req, res) => {
  const students = getStudentData();
  const newStudent = {
    id: students.length + 1,
    ...req.body
  };

  students.push(newStudent);
  saveStudentData(students);

  res.status(201).json(newStudent);
});

// UPDATE student
router.put('/:id', (req, res) => {
  const students = getStudentData();
  const index = students.findIndex(s => s.id === parseInt(req.params.id));

  if (index !== -1) {
    students[index] = { id: parseInt(req.params.id), ...req.body };
    saveStudentData(students);
    res.status(200).json(students[index]);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// DELETE student
router.delete('/:id', (req, res) => {
  let students = getStudentData();
  const exists = students.some(s => s.id === parseInt(req.params.id));

  if (exists) {
    students = students.filter(s => s.id !== parseInt(req.params.id));
    saveStudentData(students);
    res.status(200).json({ message: "Student deleted successfully" });
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// Export router
module.exports = router;
