import Project from "../models/projects";
import type { projectsInterface } from "../interface/profileInterface";

export const createProject = async (data: projectsInterface)=> {
    return await Project.create(data as any);
}
export const getProjects = async ()=> {
    return await Project.findAll();
}

export const updateProject = async (id: number, data: projectsInterface) => {
    const project = await Project.findByPk(id);

    if(!project){
        throw new Error('Project not found');
    }

    await project.update(data);
    return project;

}

export const deleteProject = async (id: number) => {
    const project = await Project.findByPk(id);

    if(!project){
        throw new Error('Project not found');
    }

    await project.destroy();
    return;


}