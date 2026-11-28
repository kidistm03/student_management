const express = require('express');
const students = require('./data/students');
console.log(students);
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});