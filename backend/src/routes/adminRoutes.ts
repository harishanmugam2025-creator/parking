import { Router } from 'express';
import { getUsers, getBookings, getReports } from '../controllers/adminController';

const router = Router();

router.get('/users', getUsers);
router.get('/bookings', getBookings);
router.get('/reports', getReports);

export default router;
