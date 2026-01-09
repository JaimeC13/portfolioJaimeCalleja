import { getProfile } from "../services/profileService"



export default async function AboutMe() {

    const profile = await getProfile();

    if (!profile) {
    return <p>Cargando información del perfil...</p>;
  }


    return(
        <>
        
        <section className="flex flex-col justify-center items-center gap-6 pt-12 px-4 sm:px-6 md:px-0">


            <div className="font-bold text-5xl">
                <h1>Sobre mi</h1>
            </div>

            <div className="text-lg font-light max-w-4xl flex flex-col gap-5 text-slate-400">
                <p >
                    Hola, Soy Jaime Calleja
                </p>
                <p>
                    {profile.firstParagraph}
                </p>
                <p>
                    {profile.secondParagraph}
                </p>

                <p>
                    {profile.thirdParagraph}
                </p>
            </div>

        </section>
        
        </>
    )
}