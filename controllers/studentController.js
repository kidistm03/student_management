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

const createStudent = (req, res) => {
    const newStudent = {
        ...req.body,
        // Generate the ID
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: newStudent
    });
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent
};