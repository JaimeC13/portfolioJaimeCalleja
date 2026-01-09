import { technoligesData } from "@/app/types/technologies";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getTechnologies = async(): Promise<technoligesData[]> => {
      try {
        const res = await fetch(`${API_URL}/technologies`, { 
            cache: 'no-store' 
        });

    if (!res.ok) {
            throw new Error('Error al obtener los datos del servidor');
        }

     const json = await res.json();

      if (Array.isArray(json)) {
            return json; 
        }

    return[];
    }

    catch(error){
    console.error("Critical Error in technologies service:", error);
    return[];
    }
}
