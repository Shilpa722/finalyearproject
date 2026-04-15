# NextGen Car Booking System — Project Report

---

## 1. Abstract

The **NextGen Car Booking System** is a modern, real-time web-based application developed using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The system enables users to search, compare, and book rental cars online with a seamless user experience. It features secure JWT-based authentication, dynamic pricing, real-time availability checking, and comprehensive dashboards for both users and administrators.

This project addresses the growing demand for digitized transportation services by providing an Ola/Uber-style booking interface tailored for car rentals. The application is fully responsive, mobile-friendly, and built with modern design principles including glassmorphism and smooth animations.

---

## 2. Introduction

### 2.1 Problem Statement

Traditional car rental processes are time-consuming, involving phone calls, paperwork, and manual availability checks. There is a need for a digital platform that simplifies the entire car booking lifecycle — from searching available vehicles to making payments and managing bookings.

### 2.2 Objective

To design and develop a full-stack web application that:
- Allows users to search, filter, and book cars in real-time
- Provides secure authentication and role-based access
- Offers an admin panel for fleet and booking management
- Delivers a modern, responsive user interface
- Implements dynamic price calculation based on rental duration

### 2.3 Scope

The system covers the following functionalities:
- User registration and authentication
- Car inventory management (Admin)
- Real-time car availability checking
- Booking creation, confirmation, and cancellation
- Payment simulation (Card, UPI, Cash)
- Dashboard analytics for administrators

---

## 3. System Architecture

### 3.1 Architecture Diagram

```
┌─────────────┐     HTTP/REST API     ┌─────────────┐     Mongoose     ┌─────────────┐
│             │ ◄──────────────────► │             │ ◄──────────────► │             │
│   React.js  │                      │  Express.js │                  │   MongoDB   │
│  (Frontend) │                      │  (Backend)  │                  │  (Database) │
│             │                      │             │                  │             │
└─────────────┘                      └─────────────┘                  └─────────────┘
    Port 3000                           Port 5000                     Port 27017
```

### 3.2 Technology Stack

| Component    | Technology                     |
| ------------ | ------------------------------ |
| Frontend     | React.js 19, Vite, Tailwind CSS |
| Backend      | Node.js, Express.js            |
| Database     | MongoDB with Mongoose ODM      |
| Auth         | JWT (JSON Web Tokens)          |
| State Mgmt   | React Context API              |
| Animations   | Framer Motion                  |
| HTTP Client  | Axios                          |

---

## 4. Modules

### 4.1 User Module
Handles user registration, login, and profile management. Passwords are hashed using bcrypt before storage. JWT tokens are issued upon successful authentication and used for subsequent API requests.

**Features:**
- Secure registration with validation
- Login with email/password
- Profile viewing and updating
- Role-based access (User vs Admin)

### 4.2 Admin Module
Provides administrative control over the platform including car fleet management, booking oversight, and user management.

**Features:**
- Dashboard with key metrics (total users, cars, bookings, revenue)
- Add, edit, and delete cars from the inventory
- View and manage all bookings (confirm, cancel, complete)
- View and remove registered users
- Revenue tracking and recent booking overview

### 4.3 Booking Module
Core module that handles the entire booking lifecycle from car selection to confirmation.

**Features:**
- Date-based car availability checking
- Dynamic price calculation (price per day × number of days)
- Booking creation with pickup location and payment method
- Booking cancellation with automated refund status
- Status tracking (pending → confirmed → completed/cancelled)

### 4.4 Payment Module (Simulated)
Implements a simulated payment flow that mimics real-world payment processing without actual payment gateway integration.

**Features:**
- Multiple payment methods (Credit/Debit Card, UPI, Cash)
- Auto-generated transaction IDs
- Payment status tracking (unpaid, paid, refunded)
- Refund simulation on booking cancellation

### 4.5 Database Module
Manages data persistence using MongoDB with Mongoose ODM. Includes three main collections with proper schema validation, indexing, and relationships.

**Collections:**
- Users (authentication and profile data)
- Cars (vehicle inventory with specifications)
- Bookings (rental records with references to users and cars)

---

## 5. Implementation Details

### 5.1 Authentication Flow
1. User registers with name, email, password, phone
2. Password is hashed using bcrypt (salt rounds: 10)
3. On login, credentials are verified and a JWT token is issued
4. Token is stored in localStorage and sent with every API request
5. Server middleware verifies the token and attaches user to the request

### 5.2 Booking Flow
1. User searches for cars using filters (location, type, fuel, etc.)
2. User selects a car and views detailed specifications
3. User enters pickup date, return date, and pickup location
4. System checks real-time availability against existing bookings
5. Dynamic price is calculated (pricePerDay × totalDays)
6. User confirms booking with chosen payment method
7. Transaction ID is generated and booking is confirmed
8. Booking appears in user's dashboard

### 5.3 REST API Design
The backend follows RESTful API conventions:
- **GET** for data retrieval
- **POST** for creation
- **PUT** for updates
- **DELETE** for removal
- Proper HTTP status codes (200, 201, 400, 401, 403, 404, 500)
- Consistent JSON response format: `{ success: true/false, data/message }`

---

## 6. Database Design (E-R Diagram)

```
┌──────────┐       1:N        ┌──────────┐       N:1        ┌──────────┐
│   USER   │ ──────────────── │ BOOKING  │ ──────────────── │   CAR    │
├──────────┤                  ├──────────┤                  ├──────────┤
│ _id      │                  │ _id      │                  │ _id      │
│ name     │                  │ user(FK) │                  │ name     │
│ email    │                  │ car(FK)  │                  │ brand    │
│ password │                  │ pickup   │                  │ type     │
│ phone    │                  │ return   │                  │ price    │
│ role     │                  │ days     │                  │ fuel     │
│ created  │                  │ price    │                  │ seats    │
└──────────┘                  │ status   │                  │ location │
                              │ payment  │                  │ image    │
                              └──────────┘                  │ features │
                                                            └──────────┘
```

**Relationships:**
- One User can have Many Bookings (1:N)
- One Car can have Many Bookings (1:N)
- Each Booking references exactly one User and one Car

---

## 7. Testing

### 7.1 API Testing (Postman)
All API endpoints were tested using Postman:
- ✅ User registration and login
- ✅ JWT token generation and verification
- ✅ Car CRUD operations
- ✅ Booking creation and cancellation
- ✅ Admin-only route protection
- ✅ Error handling for invalid inputs

### 7.2 Frontend Testing
- ✅ Form validation (empty fields, password length, email format)
- ✅ Protected route redirection
- ✅ Responsive design on mobile, tablet, and desktop
- ✅ Toast notification feedback
- ✅ Loading states and error handling

---

## 8. Screenshots

*(Screenshots can be added here after running the application)*

1. Home Page — Hero section with search
2. Cars Listing — Grid view with filters
3. Car Details — Specifications and booking form
4. Login / Register — Authentication pages
5. User Dashboard — Booking history
6. Admin Dashboard — Analytics and management

---

## 9. Future Enhancements

1. **Real Payment Gateway** — Integration with Razorpay or Stripe
2. **Google Maps** — Live location tracking and pickup point selection
3. **Email Notifications** — Booking confirmation and reminders via email
4. **Rating & Reviews** — Users can rate cars after rental completion
5. **Chat Support** — Real-time customer support chat
6. **PWA** — Progressive Web App for mobile-like experience
7. **Driver Assignment** — Option for chauffeur-driven rentals

---

## 10. Conclusion

The NextGen Car Booking System successfully demonstrates a full-stack MERN application with real-world features. The project covers all fundamental concepts including RESTful API design, database modeling, JWT authentication, state management, and responsive UI development. It provides a solid foundation for understanding how modern web applications are architected and can be extended with additional features for production use.

---

## 11. References

1. MongoDB Documentation — https://www.mongodb.com/docs/
2. Express.js Guide — https://expressjs.com/en/guide/
3. React.js Documentation — https://react.dev/
4. Node.js Documentation — https://nodejs.org/en/docs/
5. JWT Introduction — https://jwt.io/introduction/
6. Tailwind CSS v4 — https://tailwindcss.com/
7. Mongoose ODM — https://mongoosejs.com/

---

*Submitted as part of BCA Final Year Project — 2026*
