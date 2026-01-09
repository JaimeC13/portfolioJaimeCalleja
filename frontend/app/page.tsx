import Image from "next/image";
import Header from "./components/header";
import Profile from "@/app/components/profile"
import AboutMe from "@/app/components/aboutMe"
import Technologies from "./components/technologies";
import Project from "./components/project";



export default function Home() {
   return (
   
    <main >
      <Header />
      
      
      <section className="min-h-screen   ">
        <Profile />
      </section>


      <section id="about" className="min-h-screen bg-[#202020] pt-40  ">
        <AboutMe />
      </section>

      <section id="tecnologies" className="min-h-screen bg-[#1B1B1B] pt-40 py-32  ">
        <Technologies/>
      </section>

      <section id="portfolio" className="  min-h-screen bg-[#202020] pt-40 ">
        <Project/>

      </section>



    </main>
  );
}