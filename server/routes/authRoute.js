import express from 'express';
import { googleLogin } from '../controllers/authController.js';
import {verifyToken} from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/google',googleLogin)
router.get('/protected',verifyToken,(req,res)=>{
    res.json({ success: true, user: req.user });
})



export default router;