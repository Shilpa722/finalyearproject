# NextGen Car Booking System 🚗

A complete **MERN Stack** web application for real-time car booking — built as a BCA Final Year Project.

## 📸 Features

- **User Authentication** — Register/Login with JWT
- **Browse & Search Cars** — Filter by location, type, fuel, price
- **Real-time Availability** — Check car availability before booking
- **Dynamic Pricing** — Auto-calculated based on rental days
- **Booking Management** — Book, view, and cancel bookings
- **User Dashboard** — View booking history and status
- **Admin Dashboard** — Manage cars (CRUD), bookings, users, and view analytics
- **Simulated Payments** — Card, UPI, and Cash options
- **Mobile Responsive** — Works on all devices
- **Modern Dark UI** — Glassmorphism design with animations

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
| ---------- | --------------------------------- |
| Frontend   | React.js (Vite), Tailwind CSS v4  |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB (Mongoose)                |
| Auth       | JWT (JSON Web Tokens)             |
| Animations | Framer Motion                     |
| Icons      | Lucide React                      |

---

## 📁 Folder Structure

```
NextZen/
├── server/                    # Backend (Node + Express)
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── carController.js   # Car CRUD + availability
│   │   ├── bookingController.js # Booking logic
│   │   └── adminController.js # Admin stats & user mgmt
│   ├── middleware/
│   │   ├── auth.js            # JWT verification + admin guard
│   │   └── errorHandler.js    # Global error handler
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Car.js             # Car schema
│   │   └── Booking.js         # Booking schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── carRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── adminRoutes.js
│   ├── .env                   # Environment variables
│   ├── seeder.js              # Sample data seeder
│   ├── server.js              # Express entry point
│   └── package.json
│
├── client/                    # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── CarCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Auth state management
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Cars.jsx
│   │   │   ├── CarDetails.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css          # Global styles + Tailwind
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **MongoDB** — [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Git** (optional)

### Step 1: Clone or Download
```bash
cd NextZen
```

### Step 2: Setup Backend
```bash
cd server
npm install
```

### Step 3: Configure Environment
Edit `server/.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nextgen-cars
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 4: Seed the Database (Sample Data)
```bash
cd server
npm run seed
```
This will create:
- **Admin user**: admin@nextgen.com / admin123
- **Test user**: rahul@test.com / user123
- **10 sample cars** with Indian brands

### Step 5: Start the Backend
```bash
cd server
npm start
```
Server runs at: `http://localhost:5000`

### Step 6: Setup Frontend
```bash
cd client
npm install
```

### Step 7: Start the Frontend
```bash
cd client
npm run dev
```
App runs at: `http://localhost:3000`

---

## 🔑 Demo Credentials

| Role  | Email              | Password  |
| ----- | ------------------ | --------- |
| Admin | admin@nextgen.com  | admin123  |
| User  | rahul@test.com     | user123   |

---

## 📡 API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint    | Description         | Access  |
| ------ | ----------- | ------------------- | ------- |
| POST   | /register   | Register new user   | Public  |
| POST   | /login      | Login user          | Public  |
| GET    | /me         | Get current profile | Private |
| PUT    | /profile    | Update profile      | Private |

### Car Routes (`/api/cars`)
| Method | Endpoint           | Description          | Access        |
| ------ | ------------------ | -------------------- | ------------- |
| GET    | /                  | Get all cars         | Public        |
| GET    | /:id               | Get car by ID        | Public        |
| GET    | /:id/availability  | Check availability   | Public        |
| POST   | /                  | Add new car          | Admin         |
| PUT    | /:id               | Update car           | Admin         |
| DELETE | /:id               | Delete car           | Admin         |

### Booking Routes (`/api/bookings`)
| Method | Endpoint      | Description           | Access  |
| ------ | ------------- | --------------------- | ------- |
| POST   | /             | Create booking        | Private |
| GET    | /my           | Get user's bookings   | Private |
| GET    | /:id          | Get booking by ID     | Private |
| PUT    | /:id/cancel   | Cancel booking        | Private |
| GET    | /             | Get all bookings      | Admin   |
| PUT    | /:id/status   | Update booking status | Admin   |

### Admin Routes (`/api/admin`)
| Method | Endpoint      | Description             | Access |
| ------ | ------------- | ----------------------- | ------ |
| GET    | /stats        | Get dashboard stats     | Admin  |
| GET    | /users        | Get all users           | Admin  |
| DELETE | /users/:id    | Delete user             | Admin  |

---

## 🗃️ Database Schema

### User Model
```
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  phone: String,
  role: "user" | "admin",
  timestamps: true
}
```

### Car Model
```
{
  name: String (required),
  brand: String (required),
  type: "sedan" | "suv" | "hatchback" | "luxury" | "sports" | "mpv",
  year: Number,
  pricePerDay: Number (required),
  fuel: "petrol" | "diesel" | "electric" | "hybrid",
  transmission: "manual" | "automatic",
  seats: Number,
  location: String (required),
  image: String,
  description: String,
  features: [String],
  available: Boolean,
  rating: Number (0-5),
  timestamps: true
}
```

### Booking Model
```
{
  user: ObjectId (ref: User),
  car: ObjectId (ref: Car),
  pickupDate: Date (required),
  returnDate: Date (required),
  pickupLocation: String (required),
  totalDays: Number,
  totalPrice: Number,
  status: "pending" | "confirmed" | "cancelled" | "completed",
  paymentStatus: "unpaid" | "paid" | "refunded",
  paymentMethod: "card" | "upi" | "cash",
  transactionId: String,
  timestamps: true
}
```

---

## 📝 Project Modules

1. **User Module** — Registration, login, profile management
2. **Admin Module** — Dashboard with analytics, car CRUD, user management
3. **Booking Module** — Car search, availability check, booking creation, cancellation
4. **Payment Module** — Simulated payment processing (Card/UPI/Cash)
5. **Database Module** — MongoDB with Mongoose ODM

---

## 👨‍💻 Developed By

**BCA Final Year Project — 2026**  
NextGen Car Booking System

---

## 📄 License

This project is for educational purposes only.
