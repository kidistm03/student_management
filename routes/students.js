const express = require('express');

const router = express.Router();

const { getAllStudents } = require('../controllers/studentController');
// Whenever someone sends a GET request to the route represented by / in this router, execute the getAllStudents function.
router.get('/', getAllStudents);

module.exports = router;