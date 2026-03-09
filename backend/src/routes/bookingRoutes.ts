import { Router } from 'express';
import { createBooking, getUserBookings, cancelBooking } from '../controllers/bookingController';

const router = Router();

router.post('/create', createBooking);
router.get('/user', getUserBookings);
router.post('/cancel/:id', cancelBooking);

export default router;
