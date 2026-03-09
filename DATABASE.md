# Database Schema

Relational database design using PostgreSQL.

## Users

- `id` (UUID, PK)
- `name` (String)
- `email` (String, Unique)
- `phone` (String, Unique)
- `password` (String, Hashed)
- `role` (Enum: DRIVER, OWNER, ADMIN)
- `created_at` (Timestamp)

## ParkingSpaces

- `id` (UUID, PK)
- `owner_id` (UUID, FK -> Users.id)
- `title` (String)
- `location` (String/Text)
- `latitude` (Float)
- `longitude` (Float)
- `price_per_hour` (Decimal)
- `total_slots` (Integer)
- `available_slots` (Integer)
- `status` (Enum: PENDING, APPROVED, REJECTED)

## Bookings

- `id` (UUID, PK)
- `user_id` (UUID, FK -> Users.id)
- `parking_id` (UUID, FK -> ParkingSpaces.id)
- `start_time` (Timestamp)
- `end_time` (Timestamp)
- `price` (Decimal)
- `status` (Enum: PENDING, CONFIRMED, COMPLETED, CANCELLED)

## Payments

- `id` (UUID, PK)
- `booking_id` (UUID, FK -> Bookings.id)
- `payment_method` (String)
- `amount` (Decimal)
- `payment_status` (Enum: PENDING, SUCCESS, FAILED, REFUNDED)

## Reviews

- `id` (UUID, PK)
- `user_id` (UUID, FK -> Users.id)
- `parking_id` (UUID, FK -> ParkingSpaces.id)
- `rating` (Integer, 1-5)
- `review` (Text)
