

export default function Project(){
      return(
        <>
        
      <section className="max-w-6xl mx-auto py-10">
    
      <div className="text-center mb-20">
        <h2 className="text-5xl font-regular text-white tracking-tight">Mis <span className=" font-bold">Proyectos</span>
        </h2>
      </div>

   
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        
        
       <div className="w-11/12 sm:w-5/6 md:w-2/3 aspect-video bg-[#333333] rounded-2xl overflow-hidden transition-transform hover:scale-[1.02] duration-500">
</div>

    
        <div className="w-full md:w-1/2 px-4 sm:px-6 md:px-0 flex flex-col gap-6">
  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
    Lorem ipsum dolor
  </h3>

  <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-light">
    Consectetur adipiscing elit. Nam vulputate suscipit velit, quis egestas lacus cursus sed. 
    Mauris condimentum velit sit amet fermentum lacinia. Nulla tempus ligula ut lobortis tincidunt.
  </p>
         
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center border-2 border-slate-700 rounded-xl text-white hover:bg-white hover:text-black transition-all duration-300"
          >
             
          </a>
        </div>

      </div>
    </section>
        
        </>
    )
}
   

