import { Router } from "express";
import { ProfileController } from "../controller/profileController";
import { postProfileValidators } from "../validators/profieleValidators";
import multer from 'multer';

const storage = multer.memoryStorage();




const router = Router();
router.post('/', ProfileController.createProfile);
router.get('/',ProfileController.getProfiles);
router.put('/:id',ProfileController.updateProfile);

export default router;

