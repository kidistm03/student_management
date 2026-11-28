const students = require('../data/students');

const getAllStudents = (req, res) => {
    res.status(200).json({
        success: true,
        data: students
    });
};

module.exports = {
    getAllStudents
};