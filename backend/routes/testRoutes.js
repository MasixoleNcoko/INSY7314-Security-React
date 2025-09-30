const express = require('express');

const testController = require('../controllers/testController.js');


const router = express.Router();

router.get('/healthCheck', testController.healthCheck);
router.post('/greet', testController.greeter)

module.exports = router