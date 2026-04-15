// ===== Admin Routes =====
const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, getDashboardStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

// All admin routes require both authentication and admin role
router.get('/stats', protect, admin, getDashboardStats);
router.get('/users', protect, admin, getAllUsers);
router.delete('/users/:id', protect, admin, deleteUser);

module.exports = router;
