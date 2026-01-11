# Event Booking System Backend

## Overview

This is the backend API for an Event Booking System built with Node.js, Express, and MongoDB. It supports two types of users: Event Organizers and Customers, with role-based access control.

## Design Decisions

### Architecture

- **Framework**: Express.js for API routing and middleware.
- **Database**: MongoDB with Mongoose ODM for data modeling.
- **Authentication**: JWT-based authentication with bcrypt for password hashing.
- **Authorization**: Role-based middleware to restrict access based on user roles (ORGANIZER, CUSTOMER).
- **Job Queue**: Bull with Redis for handling background tasks asynchronously.

### User Roles

- **Event Organizers**: Can create and update their own events.
- **Customers**: Can browse events and book tickets.

### Models

- **User**: Stores user details including role.
- **Event**: Includes title, description, date, location, price, capacity, and organizer reference.
- **Booking**: Links customer to event with number of tickets, total price, and status.

### Background Tasks

- **Booking Confirmation**: Triggered on successful booking, simulates sending email (console log).
- **Event Update Notification**: Triggered on event update, notifies all booked customers (console log).
- Implemented using Bull queues for asynchronous processing.

### API Endpoints

- **Auth**: Register, Login
- **Events**: Create (organizer), Update (organizer), Get all, Get my events (organizer)
- **Bookings**: Book event (customer), Get my bookings (customer)

### Security

- Password hashing with bcrypt.
- JWT tokens for session management.
- Role-based access control on routes.

### Job Queue

- Used Bull for reliable job processing.
- Separate queues for booking confirmation and event notifications.
- Workers process jobs asynchronously.

### Environment Variables

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for JWT signing
- `PORT`: Server port
- `REDIS_URL`: Redis connection URL (optional, defaults to localhost)

## Setup

1. Install dependencies: `npm install`
2. Set up environment variables in `.env`
3. Start MongoDB and Redis
4. Run: `npm start`

## Demo

Record a 3-4 minute video showing the API in action, including user registration, event creation, booking, and background job logs.
