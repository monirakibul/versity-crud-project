const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors()); // Enable CORS for all routes

// Import routes
const authRoutes = require('./routes/auth.route');
const studentRoutes = require('./routes/students.route');

// Use the routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

module.exports = app;
