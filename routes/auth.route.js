const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Define routes for authentication
router.post('/login', authController.Login);
router.post('/register', authController.Register);

module.exports = router;