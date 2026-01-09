import Profile from "../models/profile";
import type { profileInterface } from "../interface/profileInterface";

export const createProfile = async (data: profileInterface)=> {
    return await Profile.create(data as any);

}

export const getProfiles = async ()=> {
    return await Profile.findAll();
}

export const updateProfile = async (id: number, data: profileInterface) => {
    const profile = await Profile.findByPk(id);

    if(!profile){
        throw new Error('Profile not found');
    }

    await profile.update(data);
    return profile;




}