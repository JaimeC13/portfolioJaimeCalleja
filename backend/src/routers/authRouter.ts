import { Router } from "express";
import { AuthController } from "../controller/authController";
import {authMiddleware} from "../middleware/authMiddleware"



const router = Router();

router.post('/login', AuthController.loginUser);
router.get('/admin', authMiddleware, AuthController.adminAccess);

export default router;

