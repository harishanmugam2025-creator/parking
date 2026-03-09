import { Router } from 'express';
import { getNearby, getById, addParking, updateParking } from '../controllers/parkingController';

const router = Router();

router.get('/nearby', getNearby);
router.get('/:id', getById);
router.post('/add', addParking);
router.put('/update/:id', updateParking);

export default router;
