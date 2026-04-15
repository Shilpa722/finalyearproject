// ===== Database Seeder =====
// Populates the database with sample cars and an admin user for testing

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Car = require('./models/Car');
const Booking = require('./models/Booking');

dotenv.config();

const sampleCars = [
  {
    name: 'Swift Dzire',
    brand: 'Maruti Suzuki',
    type: 'sedan',
    year: 2024,
    pricePerDay: 1500,
    fuel: 'petrol',
    transmission: 'manual',
    seats: 5,
    location: 'Mumbai',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/130591/dzire-2024-exterior-right-front-three-quarter-2.jpeg',
    description: 'India\'s favorite compact sedan. Perfect for city rides with great mileage.',
    features: ['AC', 'Power Steering', 'Airbags', 'ABS', 'Bluetooth'],
    rating: 4.3,
  },
  {
    name: 'Creta',
    brand: 'Hyundai',
    type: 'suv',
    year: 2024,
    pricePerDay: 2500,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    location: 'Delhi',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-5.jpeg',
    description: 'Premium SUV with a bold design and powerful performance.',
    features: ['AC', 'Panoramic Sunroof', 'Ventilated Seats', 'ADAS', 'Wireless Charging'],
    rating: 4.5,
  },
  {
    name: 'Innova Crysta',
    brand: 'Toyota',
    type: 'mpv',
    year: 2023,
    pricePerDay: 3000,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 7,
    location: 'Bangalore',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/140809/innova-crysta-exterior-right-front-three-quarter-2.png',
    description: 'The king of MPVs. Spacious and comfortable for family trips.',
    features: ['AC', 'Captain Seats', 'Airbags', 'Cruise Control', 'Rear AC Vents'],
    rating: 4.7,
  },
  {
    name: 'i20',
    brand: 'Hyundai',
    type: 'hatchback',
    year: 2024,
    pricePerDay: 1200,
    fuel: 'petrol',
    transmission: 'manual',
    seats: 5,
    location: 'Pune',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/150563/i20-exterior-right-front-three-quarter-2.jpeg',
    description: 'Sporty premium hatchback with a connected car experience.',
    features: ['AC', 'Sunroof', 'BlueLink Connected Car', 'Airbags', 'LED Headlamps'],
    rating: 4.2,
  },
  {
    name: 'Fortuner',
    brand: 'Toyota',
    type: 'suv',
    year: 2024,
    pricePerDay: 5000,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 7,
    location: 'Mumbai',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-20.jpeg',
    description: 'Legendary SUV built for adventure and luxury.',
    features: ['4WD', 'Leather Seats', 'JBL Sound System', '360 Camera', 'TPMS'],
    rating: 4.8,
  },
  {
    name: 'City',
    brand: 'Honda',
    type: 'sedan',
    year: 2024,
    pricePerDay: 2000,
    fuel: 'petrol',
    transmission: 'automatic',
    seats: 5,
    location: 'Delhi',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-exterior-right-front-three-quarter-2.jpeg',
    description: 'A premium sedan that offers refined driving and advanced features.',
    features: ['AC', 'Lane Watch Camera', 'Sunroof', 'Honda Sensing', 'Alexa Built-in'],
    rating: 4.4,
  },
  {
    name: 'Thar',
    brand: 'Mahindra',
    type: 'suv',
    year: 2024,
    pricePerDay: 3500,
    fuel: 'diesel',
    transmission: 'manual',
    seats: 4,
    location: 'Jaipur',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/40087/thar-exterior-right-front-three-quarter-57.jpeg',
    description: 'Iconic off-roader. Built to conquer any terrain in style.',
    features: ['4WD', 'Convertible Roof', 'Touchscreen', 'Adventure Ready', 'Drizzle-Proof'],
    rating: 4.6,
  },
  {
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    type: 'luxury',
    year: 2024,
    pricePerDay: 8000,
    fuel: 'petrol',
    transmission: 'automatic',
    seats: 5,
    location: 'Mumbai',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/144681/c-class-exterior-right-front-three-quarter.jpeg',
    description: 'Experience luxury at its finest. The ultimate executive sedan.',
    features: ['Leather Interior', 'MBUX', 'Ambient Lighting', 'Burmester Sound', 'ADAS'],
    rating: 4.9,
  },
  {
    name: 'Baleno',
    brand: 'Maruti Suzuki',
    type: 'hatchback',
    year: 2024,
    pricePerDay: 1100,
    fuel: 'petrol',
    transmission: 'manual',
    seats: 5,
    location: 'Chennai',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/159099/baleno-exterior-right-front-three-quarter.jpeg',
    description: 'Bold and dynamic premium hatchback with strong hybrid technology.',
    features: ['AC', 'SmartPlay Pro', 'HUD', 'Suzuki Connect', 'LED Projector Lamps'],
    rating: 4.1,
  },
  {
    name: 'XUV700',
    brand: 'Mahindra',
    type: 'suv',
    year: 2024,
    pricePerDay: 3200,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 7,
    location: 'Hyderabad',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/42355/xuv700-exterior-right-front-three-quarter-3.jpeg',
    description: 'Tech-loaded SUV with dual-screen setup and advanced driver assistance.',
    features: ['ADAS', 'Dual Screens', 'Panoramic Sunroof', 'Sony 3D Sound', 'Flush Door Handles'],
    rating: 4.5,
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear existing data
    await User.deleteMany();
    await Car.deleteMany();
    await Booking.deleteMany();
    console.log('🗑️  Existing data cleared');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@nextgen.com',
      password: 'admin123',
      phone: '9999999999',
      role: 'admin',
    });
    console.log('👑 Admin user created: admin@nextgen.com / admin123');

    // Create a sample regular user
    const user = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@test.com',
      password: 'user123',
      phone: '8888888888',
      role: 'user',
    });
    console.log('👤 Test user created: rahul@test.com / user123');

    // Insert sample cars
    await Car.insertMany(sampleCars);
    console.log(`🚗 ${sampleCars.length} sample cars inserted`);

    console.log('\n✅ Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding Error:', error.message);
    process.exit(1);
  }
};

seedData();
