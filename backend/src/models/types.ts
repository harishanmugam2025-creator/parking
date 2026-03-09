// backend/src/models/types.ts

export enum Role {
  DRIVER = 'DRIVER',
  OWNER = 'OWNER',
  ADMIN = 'ADMIN'
}

export enum ParkingStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED'
}

export interface User {
  id: string; // UUID
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
}

export interface ParkingSpace {
  id: string; // UUID
  ownerId: string; // FK -> User.id
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  pricePerHour: number;
  totalSlots: number;
  availableSlots: number;
  status: ParkingStatus;
}

export interface Booking {
  id: string; // UUID
  userId: string; // FK -> User.id
  parkingId: string; // FK -> ParkingSpace.id
  startTime: Date;
  endTime: Date;
  price: number;
  status: BookingStatus;
}

export interface Payment {
  id: string; // UUID
  bookingId: string; // FK -> Booking.id
  paymentMethod: string;
  amount: number;
  paymentStatus: PaymentStatus;
}

export interface Review {
  id: string; // UUID
  userId: string; // FK -> User.id
  parkingId: string; // FK -> ParkingSpace.id
  rating: number; // 1-5
  reviewText: string;
}
