
import Link from "next/link"
import {ScrollDown }  from "@/app/ui/scrollDown"
import { getProfile } from "../services/profileService"




export default async function Profile() {
   const profile = await getProfile();
   
   if (!profile) {
    return <p>Cargando información del perfil...</p>;
  }

  return (
    <>

    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center w-full mt-32 gap-6 lg:gap-24">


      <section className="flex flex-col gap-3  ">
        <h1 className="font-bold text-5xl ">Hola, Soy </h1>
        <span className="font-bold text-4xl ">{profile.name}</span>
        <h1 className="text-lg font-medium text-[#828282] text-slate-400">{profile.title}</h1>
        <Link className="flex justify-center items-center bg-[#8B2F2F] text-white py-4 hover:bg-[#1B1B1B]  transition-all font-medium hover:bg-[#582727] duration-500 " href="#">Descargar Cv</Link>
      </section>

      <section className="w-2/3 md:h-96 h-72  bg-[#828282] "> </section>
    </div>

   <ScrollDown targetId="about" />

  
   
    </>
  )
   
}