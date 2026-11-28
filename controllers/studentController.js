const students = require('../data/students');

const getAllStudents = (req, res) => {
    res.status(200).json({
        success: true,
        data: students
    });
};

const getStudentById = (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
};

module.exports = {
    getAllStudents,
    getStudentById
};