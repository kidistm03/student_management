const express = require('express');

const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent
} = require('../controllers/studentController');

router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);

module.exports = router;