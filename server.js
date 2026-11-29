const express = require('express');
const logger = require('./middleware/logger');

const app = express();
app.use(express.json());
app.use(logger);
const PORT = 3000;

const studentRoutes = require('./routes/students');

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});