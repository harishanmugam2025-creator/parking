"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBooking = exports.getUserBookings = exports.createBooking = void 0;
const bookings = [];
const createBooking = (req, res) => {
    const newBooking = {
        id: Date.now().toString(),
        ...req.body,
        status: 'ACTIVE',
        createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    return res.status(201).json(newBooking);
};
exports.createBooking = createBooking;
const getUserBookings = (req, res) => {
    const { userId } = req.query; // in real app, get from req.user
    const userBookings = bookings.filter(b => b.userId === userId);
    return res.json(userBookings);
};
exports.getUserBookings = getUserBookings;
const cancelBooking = (req, res) => {
    const { id } = req.params;
    const index = bookings.findIndex(b => b.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Booking not found' });
    }
    bookings[index].status = 'CANCELLED';
    return res.json(bookings[index]);
};
exports.cancelBooking = cancelBooking;
