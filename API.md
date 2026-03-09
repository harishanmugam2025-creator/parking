# API Documentation

All backend REST API endpoints.

## Auth Endpoints

- `POST /auth/register` - Register a new user (Driver/Owner).
- `POST /auth/login` - Authenticate and receive JWT.

## Parking Endpoints

- `GET /parking/nearby` - Get nearby parking spots using geocoding.
- `GET /parking/:id` - Get specific parking spot details.
- `POST /parking/add` - (Owner) Add a new parking space.
- `PUT /parking/update` - (Owner) Update parking space details.

## Booking Endpoints

- `POST /booking/create` - Book a parking slot.
- `GET /booking/user` - Get history of user bookings.
- `POST /booking/cancel` - Cancel a booking.

## Payments Endpoints

- `POST /payment/create` - Initiate a payment intent.
- `POST /payment/verify` - Verify completed payment via webhook/client callback.

## Admin Endpoints

- `GET /admin/users` - View all registered users.
- `GET /admin/bookings` - View system-wide bookings.
- `GET /admin/reports` - Generate analytics and revenue reports.
