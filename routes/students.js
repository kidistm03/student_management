const express = require('express');

const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent,
    searchStudents,
    getStudentStats
} = require('../controllers/studentController');

router.get('/', getAllStudents);
router.get('/search', searchStudents);
router.get('/stats', getStudentStats);
router.get('/:id', getStudentById);

router.post('/', createStudent);
router.put('/:id', updateStudent);
router.patch('/:id', patchStudent);
router.delete('/:id', deleteStudent);

module.exports = router;