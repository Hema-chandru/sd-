const express = require('express');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const SECRET_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJoZW1hIiwiaWF0IjoxNzYzNTA1MDE2LCJleHAiOjE3NjM1MDg2MTZ9.kzsKZnsIfPqK550C2XYXr1oaxMnVcV81sLzvd-BKMy0';
const dataPath = path.join(__dirname, '../data/users.json');

// helper functions
function getUserData() {
  if (!fs.existsSync(dataPath)) fs.writeFileSync(dataPath, JSON.stringify([]));
  const jsonData = fs.readFileSync(dataPath);
  return JSON.parse(jsonData);
}

function saveUserData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// Register new user
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  const users = getUserData();

  const existingUser = users.find(u => u.username === username);
  if (existingUser)
    return res.status(409).json({ message: 'Username already exists' });

  const newUser = { id: users.length + 1, username, password }; // plain text password
  users.push(newUser);
  saveUserData(users);

  res.status(201).json({ message: 'User registered successfully' });
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const users = getUserData();

  const user = users.find(u => u.username === username);
  if (!user)
    return res.status(404).json({ message: 'User not found' });

  if (user.password !== password)
    return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, {
    expiresIn: '1h'
  });

  res.status(200).json({ message: 'Login successful', token });
});

module.exports = router;
