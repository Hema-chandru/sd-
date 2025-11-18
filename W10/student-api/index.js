// index.js
const express = require('express');
const app = express();

// Middleware to parse JSON request body
app.use(express.json());

// Import the student router
const studentRoutes = require('./routes/student');

// Mount the router
app.use('/students', studentRoutes);

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
