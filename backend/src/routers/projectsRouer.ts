import { Router } from "express";
import { ProjectsController } from "../controller/projectsController";

const router = Router();

router.post('/', ProjectsController.createProject);           
router.get('/', ProjectsController.getProject);
router.put('/:id', ProjectsController.updateProject);
router.delete('/:id', ProjectsController.deleteProject);

export default router;
    

