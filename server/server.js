// ===== NextGen Car Booking System - Server Entry Point =====
// Main Express server configuration

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ===== Middleware =====
app.use(cors());                    // Enable CORS for frontend
app.use(express.json());            // Parse JSON request bodies
app.use(morgan('dev'));             // HTTP request logger

// ===== API Routes =====
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/cars', require('./routes/carRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// ===== Health Check Route =====
app.get('/', (req, res) => {
  res.json({
    message: '🚗 NextGen Car Booking System API is running!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      cars: '/api/cars',
      bookings: '/api/bookings',
      admin: '/api/admin',
    },
  });
});

// ===== Error Handler =====
app.use(errorHandler);

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
