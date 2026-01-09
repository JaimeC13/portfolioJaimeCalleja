import { ProfileData } from "@/app/types/profile";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getProfile = async(): Promise<ProfileData | null> => {
    try{
         const res = await fetch(`${API_URL}/profile`, { 
      cache: 'no-store' 
    });

    if(!res.ok){
          throw new Error('Error al obtener los datos del servidor');
    }
     const json = await res.json();

     if (Array.isArray(json) && json.length > 0) {
      return json[0];
    }

    return null;
    }

    catch(error){
    console.error("Critical Error in getProfile service:", error);
    return null;
    }
}
