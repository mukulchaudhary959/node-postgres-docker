const express = require('express');

const userRoutes = require('./routes/userRoutes');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Application is running'
    });
});

app.use('/users', userRoutes);

app.use(errorHandler);

module.exports = app;