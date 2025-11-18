import express from 'express';
import {registerUser,loginUser,logoutUser,getProfile,} from '../controller/user.controller.js';
import { authenticate } from '../middleware/authorize.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', authenticate, logoutUser);
router.get('/me', authenticate, getProfile);

export default router;
