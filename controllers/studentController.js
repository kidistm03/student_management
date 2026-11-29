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

const searchStudents = (req, res) => {
    const { search, status, course, minGpa, maxGpa } = req.query;

    let filteredStudents = students;

    // Search by name or email
    if (search) {
        filteredStudents = filteredStudents.filter(student =>
            student.name.toLowerCase().includes(search.toLowerCase()) ||
            student.email.toLowerCase().includes(search.toLowerCase())
        );
    }

    // Filter by status
    if (status) {
        filteredStudents = filteredStudents.filter(student =>
            student.status.toLowerCase() === status.toLowerCase()
        );
    }

    // Filter by course
    if (course) {
        filteredStudents = filteredStudents.filter(student =>
            student.course.toLowerCase().includes(course.toLowerCase())
        );
    }

    // Filter by minimum GPA
    if (minGpa !== undefined) {
        filteredStudents = filteredStudents.filter(student =>
            student.gpa >= Number(minGpa)
        );
    }

    // Filter by maximum GPA
    if (maxGpa !== undefined) {
        filteredStudents = filteredStudents.filter(student =>
            student.gpa <= Number(maxGpa)
        );
    }

    res.status(200).json({
        success: true,
        count: filteredStudents.length,
        data: filteredStudents
    });
};

const getStudentStats = (req, res) => {
    const totalStudents = students.length;

    const averageGPA = totalStudents > 0
        ? students.reduce((sum, student) => sum + student.gpa, 0) / totalStudents
        : 0;

    const studentsByCourse = {};

    students.forEach(student => {
        if (studentsByCourse[student.course]) {
            studentsByCourse[student.course]++;
        } else {
            studentsByCourse[student.course] = 1;
        }
    });

    res.status(200).json({
        success: true,
        data: {
            totalStudents,
            averageGPA: Number(averageGPA.toFixed(2)),
            studentsByCourse
        }
    });
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent,
    searchStudents,
    getStudentStats
};