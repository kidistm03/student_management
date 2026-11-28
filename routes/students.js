const express = require('express');

const router = express.Router();

const {
    getAllStudents,
    getStudentById
} = require('../controllers/studentController');
// Whenever someone sends a GET request to the route represented by / in this router, execute the getAllStudents function.
router.get('/', getAllStudents);
router.get('/:id', getStudentById);

module.exports = router;