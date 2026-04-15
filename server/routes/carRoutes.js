// ===== Car Routes =====
const express = require('express');
const router = express.Router();
const { getCars, getCarById, checkAvailability, createCar, updateCar, deleteCar } = require('../controllers/carController');
const { protect, admin } = require('../middleware/auth');

router.route('/').get(getCars).post(protect, admin, createCar);
router.route('/:id').get(getCarById).put(protect, admin, updateCar).delete(protect, admin, deleteCar);
router.get('/:id/availability', checkAvailability);

module.exports = router;
