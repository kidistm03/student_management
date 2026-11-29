const validateStudent = (req, res, next) => {
    const { name, email, age, course, gpa, status } = req.body;

    // Check required fields
        // if any one of these conditions is true, run the code inside the curly braces
    if (!name || !email || age === undefined || !course || gpa === undefined || !status) {
        return res.status(400).json({
            success: false,
            message: 'All student fields are required'
        });
    }

    // Check name
    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Name must be a valid string'
        });
    }

    // Check email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email address'
        });
    }

    // Check age
    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Age must be a positive integer'
        });
    }

    // Check course
    if (typeof course !== 'string' || course.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Course must be a valid string'
        });
    }

    // Check GPA
    if (typeof gpa !== 'number' || gpa < 0 || gpa > 4) {
        return res.status(400).json({
            success: false,
            message: 'GPA must be between 0 and 4'
        });
    }

    // Check status
    if (!['Active', 'Inactive'].includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Status must be Active or Inactive'
        });
    }

    next();
};

module.exports = validateStudent; 

