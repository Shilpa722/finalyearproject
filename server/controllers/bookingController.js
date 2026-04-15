// ===== Booking Controller =====
// Handles booking creation, retrieval, cancellation, and admin management

const Booking = require('../models/Booking');
const Car = require('../models/Car');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { car, pickupDate, returnDate, pickupLocation, paymentMethod } = req.body;

    // Find the car to get price
    const carData = await Car.findById(car);
    if (!carData) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Check availability (no overlapping bookings)
    const conflicting = await Booking.find({
      car,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          pickupDate: { $lte: new Date(returnDate) },
          returnDate: { $gte: new Date(pickupDate) },
        },
      ],
    });

    if (conflicting.length > 0) {
      return res.status(400).json({ success: false, message: 'Car is not available for the selected dates' });
    }

    // Calculate total days and price
    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);
    const diffTime = Math.abs(returnD - pickup);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (totalDays < 1) {
      return res.status(400).json({ success: false, message: 'Minimum booking is 1 day' });
    }

    const totalPrice = totalDays * carData.pricePerDay;

    // Generate a simulated transaction ID
    const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      car,
      pickupDate: pickup,
      returnDate: returnD,
      pickupLocation,
      totalDays,
      totalPrice,
      paymentMethod: paymentMethod || 'card',
      paymentStatus: 'paid', // Simulated payment
      transactionId,
      status: 'confirmed',
    });

    // Populate car and user details
    const populatedBooking = await Booking.findById(booking._id)
      .populate('car', 'name brand image type')
      .populate('user', 'name email');

    res.status(201).json({ success: true, data: populatedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged-in user's bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('car', 'name brand image type pricePerDay location')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('car', 'name brand image type pricePerDay location')
      .populate('user', 'name email phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Ensure user can only view their own bookings (or admin)
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this booking' });
    }

    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Only the booking owner or admin can cancel
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    booking.paymentStatus = 'refunded';
    await booking.save();

    res.json({ success: true, data: booking, message: 'Booking cancelled and refund initiated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings (Admin only)
// @route   GET /api/bookings
// @access  Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car', 'name brand image type pricePerDay')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update booking status (Admin only)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = status;
    await booking.save();

    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
};
