import {Router} from "express";
import { TechnologiesController } from "../controller/technologiesControler";

const router = Router();


router.post('/', TechnologiesController.createTechnology);
router.get('/', TechnologiesController.getTechnologies);
router.put('/:id', TechnologiesController.updateTechnology);
router.delete('/:id', TechnologiesController.deleteTechnology);


export default router;