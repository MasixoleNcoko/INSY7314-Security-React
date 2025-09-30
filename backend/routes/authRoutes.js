const express = require('express');
const {register, login, logout} = require('../controllers/authController.js');

const router = express.Router();
// login and register are POST request
router.post('/login', login);
router.post('/register', register);
// logout is GET request
router.get('/logout', logout);

module.exports = router;