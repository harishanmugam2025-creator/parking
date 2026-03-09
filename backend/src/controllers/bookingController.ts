// src/controllers/bookingController.ts
import { Request, Response } from 'express';

const bookings: any[] = [];

export const createBooking = (req: Request, res: Response) => {
  const newBooking = {
    id: Date.now().toString(),
    ...req.body,
    status: 'ACTIVE',
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  return res.status(201).json(newBooking);
};

export const getUserBookings = (req: Request, res: Response) => {
  const { userId } = req.query; // in real app, get from req.user
  const userBookings = bookings.filter(b => b.userId === userId);
  return res.json(userBookings);
};

export const cancelBooking = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = bookings.findIndex(b => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  bookings[index].status = 'CANCELLED';
  return res.json(bookings[index]);
};
