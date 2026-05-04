const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');

const app = express();

// 1. Security Middleware (Helmet)
app.use(helmet());

// 2. Logging Middleware (Morgan)
app.use(morgan('dev'));

// 3. Body Parser (Important: Allows reading JSON from Postman/REST Client)
app.use(express.json());

// 4. Routes
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes);

// 5. Global Error Handler (Professional touch)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ 
        error: err.message || 'Internal Server Error' 
    });
});

module.exports = app;