import type   { Request, Response } from "express";
import { createProfile, getProfiles, updateProfile } from "../service/profieleService";
import cloudinary from "../config/cloudinary"


export class ProfileController {
    static  createProfile = async(req: Request, res: Response) => {
    
        try{
            const data = req.body;
            const createdProfile = await createProfile(data);
            res.status(201).json(createdProfile);
        }

        catch(error){
            console.error('Error creating profile:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    
    static  getProfiles = async(req: Request, res: Response) => {
        try{
            const profiles = await getProfiles();
            res.status(200).json(profiles);
            console.profile
        }
        catch(error){
            console.error('Error fetching profiles:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static updateProfile = async(req: Request, res: Response) => {
        try{
            const {id} = req.params;
            const data = req.body;

            const updatedProfile = await updateProfile(Number(id), data);
            res.status(200).json(updatedProfile)
        }

        catch(error){
            console.error('Error updating profile:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }




 }

