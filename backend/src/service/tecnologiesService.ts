import  technologies  from "../models/technologies";
import { technologyInterface } from "../interface/profileInterface";

export const GetTechnologies = async () => {
    return await technologies.findAll();
}

export const CreateTechnology = async (data:technologyInterface ) => {
    return await technologies.create(data as any);
}

export const UpdateTechnology = async (id: number, data: any) => {
    const technology = await technologies.findByPk(id);

    if(!technology){
        throw new Error('Technology not found');
    }
    await technology.update(data);
    return technology;
}

export const DeleteTechnology = async (id: number) => {


    const technology = await technologies.findByPk(id);
    if(!technology){
        throw new Error('Technology not found');
    }
    await technology.destroy();
    return;
}