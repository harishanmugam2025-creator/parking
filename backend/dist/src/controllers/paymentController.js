"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyPayment = exports.createPayment = void 0;
const payments = [];
const createPayment = (req, res) => {
    const { bookingId, amount, paymentMethod } = req.body;
    const newPayment = {
        id: Date.now().toString(),
        bookingId,
        amount,
        paymentMethod,
        status: 'PENDING',
        createdAt: new Date().toISOString()
    };
    payments.push(newPayment);
    // In a real app, this would call Stripe/Razorpay SDK
    return res.status(201).json({ ...newPayment, clientSecret: 'pi_test_secret' });
};
exports.createPayment = createPayment;
const verifyPayment = (req, res) => {
    const { paymentId, status } = req.body;
    const index = payments.findIndex(p => p.id === paymentId);
    if (index === -1) {
        return res.status(404).json({ message: 'Payment not found' });
    }
    payments[index].status = status || 'SUCCESS';
    return res.json(payments[index]);
};
exports.verifyPayment = verifyPayment;
