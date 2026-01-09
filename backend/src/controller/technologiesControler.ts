
import { Response, Request } from "express";
import { CreateTechnology, UpdateTechnology, GetTechnologies, DeleteTechnology  } from "../service/tecnologiesService";


export class TechnologiesController {


    static async createTechnology(req:Request, res:Response) {
        try {
            const data = req.body;
            const createTechnology = await CreateTechnology(data);
            res.status(201).json(createTechnology);
        }
        catch (error) {
            res.status(500).json({'message': 'Internal server error' });
        }
    }

    static async getTechnologies(req:Request, res:Response) {
        try {
            const technologies = await GetTechnologies();
            res.status(200).json(technologies);
        } 
        catch (error) {
            res.status(500).json({'message': 'Internal server error' });
        }
    }

    static async updateTechnology(req:Request, res:Response) {
        try {
            const {id} = req.params;
            const data = req.body;
            const updateTechnology = await UpdateTechnology(Number(id), data);
            res.status(200).json(updateTechnology);
        }
        catch (error) {
            res.status(500).json({'message': 'Internal server error' });
        }
    }

    static async deleteTechnology(req:Request, res:Response) {
        try {
            const {id} = req.params;
            await DeleteTechnology(Number(id), );
            res.status(204).json({'message': 'Technology deleted successfully' });
        }

        catch (error) {
            res.status(500).json({'message': 'Internal server error' });
        }
    }



}