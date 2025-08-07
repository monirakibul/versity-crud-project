const express = require('express');
const router = express.Router();
const studentController = require('../controllers/students.controller');

// Define routes for authentication
router.get('/', studentController.getAllStudents);
router.post('/', studentController.addStudent);
router.put('/', studentController.updateStudent);
router.delete('/', studentController.deleteStudent);

module.exports = router;