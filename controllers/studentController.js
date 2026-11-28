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

const updateStudent = (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    const updatedStudent = {
        ...req.body,
        id: id
    };

    students[studentIndex] = updatedStudent;

    res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: updatedStudent
    });
};

const patchStudent =(req,res)=>{
    const id =Number(req.params.id);

    const studentIndex = students.findIndex(student=>student.id == id);

    if (studentIndex === -1){
        return res.status(404) . json ({
            success:false,
            message : 'Student not found'
        });
    }
    const updatedStudent ={
        ...students[studentIndex],
        ...req.body,
        id: id
    };

    students[studentIndex] = updatedStudent;

    res.status(200) .json({
        success:true,
        message: 'Student updated successfully',
        data: updatedStudent
    });
};
const deleteStudent = (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        success: true,
        message: 'Student deleted successfully',
        data: deletedStudent[0]
    });
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
};