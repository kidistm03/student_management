const express = require('express');
const app = express();

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const PORT = 3000;

const studentRoutes = require('./routes/students');

app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});