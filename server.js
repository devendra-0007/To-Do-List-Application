require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

// Connect to Database
connectDB();

const app = express();

// Core Middleware
app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/', (req, res) => {
  res.status(200).send('API is running');
});

// API Routes
app.use('/api/tasks', taskRoutes);

// Error Handling Middleware
app.use(notFoundHandler);
app.use(globalErrorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});