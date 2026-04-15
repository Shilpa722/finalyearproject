// ===== Car Controller =====
// Handles CRUD operations for cars and availability checks

const Car = require('../models/Car');
const Booking = require('../models/Booking');

// @desc    Get all cars (with optional filters)
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res) => {
  try {
    const { type, location, fuel, transmission, minPrice, maxPrice, search } = req.query;

    // Build filter object dynamically
    let filter = {};

    if (type) filter.type = type;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (fuel) filter.fuel = fuel;
    if (transmission) filter.transmission = transmission;
    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }

    const cars = await Car.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: cars.length,
      data: cars,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single car by ID
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    res.json({ success: true, data: car });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check car availability for given dates
// @route   GET /api/cars/:id/availability
// @access  Public
const checkAvailability = async (req, res) => {
  try {
    const { pickupDate, returnDate } = req.query;

    if (!pickupDate || !returnDate) {
      return res.status(400).json({ success: false, message: 'Please provide pickup and return dates' });
    }

    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Check for overlapping bookings
    const conflictingBookings = await Booking.find({
      car: req.params.id,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          pickupDate: { $lte: new Date(returnDate) },
          returnDate: { $gte: new Date(pickupDate) },
        },
      ],
    });

    const isAvailable = conflictingBookings.length === 0 && car.available;

    res.json({
      success: true,
      data: {
        available: isAvailable,
        conflictingBookings: conflictingBookings.length,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new car (Admin only)
// @route   POST /api/cars
// @access  Private/Admin
const createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json({ success: true, data: car });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a car (Admin only)
// @route   PUT /api/cars/:id
// @access  Private/Admin
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    res.json({ success: true, data: car });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a car (Admin only)
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    res.json({ success: true, message: 'Car removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getCars, getCarById, checkAvailability, createCar, updateCar, deleteCar };
