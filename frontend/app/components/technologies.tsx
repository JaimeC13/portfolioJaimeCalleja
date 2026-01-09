
import { getTechnologies } from "../services/technologiesService"



export default async function Technologies(){

    const Technologies = await getTechnologies();
    
        if (!Technologies) {return <p>Cargando información del perfil...</p>;}


    return(
        <>
        <main className="flex flex-col justify-center items-center gap-20">

            <div>
                <h1 className="font-bold text-5xl " >
                    Tecnologias
                </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {Technologies.map((technologie) => (
          <div 
            key={technologie.id} 
            className="flex flex-col w-56 h-56  items-center justify-center  bg-[#202020] rounded-l border-2 border-white/5 hover:bg-[#8B2F2F] transition-all group duration-300">
            <img 
              src={technologie.iconUrl} 
              alt={technologie.name} 
              className=" h-12 mb-4 grayscale group-hover:grayscale-0 transition-all duration-300" 
            />
            <span className="text-lg font-light text-slate-400 group-hover:text-white">
              {technologie.name}
            </span>
          </div>
        ))}
      </div>

            


        </main>
        
        
        </>
    )

}