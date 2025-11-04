const express = require('express');
const app = express();
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/student');

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
