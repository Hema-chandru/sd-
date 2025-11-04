const express = require('express');
const fs = require('fs');
const path = require('path');
const authenticateToken = require('../middleware/authMiddleware');
const router = express.Router();

const dataPath = path.join(__dirname, '../data/students.json');

// helper functions
function getStudentData() {
  if (!fs.existsSync(dataPath)) fs.writeFileSync(dataPath, JSON.stringify([]));
  const jsonData = fs.readFileSync(dataPath);
  return JSON.parse(jsonData);
}

function saveStudentData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET all students
router.get('/', authenticateToken, (req, res) => {
  const students = getStudentData();
  res.json(students);
});

// GET student by ID
router.get('/:id', authenticateToken, (req, res) => {
  const students = getStudentData();
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (student) res.json(student);
  else res.status(404).json({ message: 'Student not found' });
});

// CREATE new student
router.post('/', authenticateToken, (req, res) => {
  const students = getStudentData();
  const newStudent = { id: students.length + 1, ...req.body };
  students.push(newStudent);
  saveStudentData(students);

  res.status(201).json(newStudent);
});

// UPDATE student
router.put('/:id', authenticateToken, (req, res) => {
  const students = getStudentData();
  const index = students.findIndex(s => s.id === parseInt(req.params.id));

  if (index !== -1) {
    students[index] = { id: parseInt(req.params.id), ...req.body };
    saveStudentData(students);
    res.json(students[index]);
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

// DELETE student
router.delete('/:id', authenticateToken, (req, res) => {
  let students = getStudentData();
  const index = students.findIndex(s => s.id === parseInt(req.params.id));

  if (index !== -1) {
    students = students.filter(s => s.id !== parseInt(req.params.id));
    saveStudentData(students);
    res.json({ message: 'Student deleted successfully' });
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

module.exports = router;
