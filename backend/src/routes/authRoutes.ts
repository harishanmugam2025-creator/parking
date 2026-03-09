// src/routes/authRoutes.ts
import { Router } from 'express';
import { 
    registerDriver, 
    registerOwner, 
    login, 
    adminLogin,
    forgotPassword
} from '../controllers/authController';

const router = Router();

router.post('/register-driver', registerDriver);
router.post('/register-owner', registerOwner);
router.post('/login', login);
router.post('/admin-login', adminLogin);
router.post('/forgot-password', forgotPassword);

export default router;
