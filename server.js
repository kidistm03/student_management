const express = require('express');

const app = express();
app.use(express.json());
const PORT = 3000;

const studentRoutes = require('./routes/students');

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});