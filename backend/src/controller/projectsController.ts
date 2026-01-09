import type  { Request, Response } from "express";
import { createProject, getProjects, updateProject, deleteProject } from "../service/projectsService";



export class ProjectsController {


    static  createProject = async(req: Request, res: Response) => {
        try{
            const data = req.body
            const createdProject = await createProject(data);
            res.status(201).json(createdProject);
        }
        catch(error){
            console.error('Error creating project:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } 

    static getProject = async(req: Request, res: Response) => {
        try{
            const projects = await getProjects();
            res.status(200).json(projects);
        }
        catch(error){
            console.error('Error fetching projects:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static updateProject = async(req: Request, res: Response) => {
        try{
            const {id} = req.params;
            const data = req.body;

            const UpdateProject = await updateProject(Number(id), data);
            res.status(200).json(UpdateProject);
        }
        catch(error){
            console.error('Error updating project:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    
    static deleteProject = async(req: Request, res: Response) => {
        try{
            const {id} = req.params;
            await deleteProject(Number(id));
            res.status(204).json({ message: 'Project deleted successfully' });
        }
        catch(error){
            console.error('Error deleting project:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }



}


