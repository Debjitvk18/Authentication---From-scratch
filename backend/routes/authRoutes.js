import { registerUser,loginUser,updateUser,getUserProfile,deleteUser,logoutUser } from "../controller/userController.js";
import express from 'express';
import { authMiddleware } from "../middleware/authMiddleware.js";

const router=express.Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/profile',authMiddleware,getUserProfile);
router.put('/update',authMiddleware,updateUser);
router.delete('/delete',authMiddleware,deleteUser);
router.post('/logout',authMiddleware,logoutUser);   

export default router;