// ===== Car Model =====
// Defines the Car schema for the vehicle inventory

const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide the car name'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Please provide the car brand'],
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Please provide the car type'],
      enum: ['sedan', 'suv', 'hatchback', 'luxury', 'sports', 'mpv'],
    },
    year: {
      type: Number,
      required: [true, 'Please provide the manufacturing year'],
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Please provide the rental price per day'],
    },
    fuel: {
      type: String,
      enum: ['petrol', 'diesel', 'electric', 'hybrid'],
      default: 'petrol',
    },
    transmission: {
      type: String,
      enum: ['manual', 'automatic'],
      default: 'manual',
    },
    seats: {
      type: Number,
      default: 5,
    },
    location: {
      type: String,
      required: [true, 'Please provide the car location'],
    },
    image: {
      type: String,
      default: '/images/default-car.png',
    },
    description: {
      type: String,
      default: '',
    },
    features: {
      type: [String],
      default: [],
    },
    available: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Car', carSchema);
