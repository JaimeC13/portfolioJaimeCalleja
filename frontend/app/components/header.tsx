import Link from "next/link"

export default function Header() {
  return (
    <>

<header className="sticky top-0 z-50 py-1 bg-[#1B1B1B]/70 backdrop-blur-md">

<div className="flex flex-col md:flex-row gap-3 md:gap-5 items-center justify-center m-6 md:m-10 md:pr-20 text-base md:text-lg font-bold">
        <Link href="#aboutMe" aria-label="go to home" className="rounded-3xl transition-all duration-300 hover:px-4 hover:py-2 hover:bg-[#8B2F2F] hover:animate-bounce ">
        Sobre mi
        </Link>

         <Link href="#tecnologies" aria-label="go to home " className="rounded-3xl transition-all duration-300 hover:px-4 hover:py-2 hover:bg-[#8B2F2F] hover:animate-bounce">
        Tecnolgias
        </Link>

         <Link href="#portfolio" aria-label="go to home" className="rounded-3xl transition-all duration-300 hover:px-4 hover:py-2 hover:bg-[#8B2F2F] hover:animate-bounce">
        portafolio
        </Link>

        <Link href="#contact" aria-label="go to home" className="rounded-3xl transition-all duration-300 hover:px-4 hover:py-2 hover:bg-[#8B2F2F] hover:animate-bounce">
        contacto
        </Link>

    </div>
</header>
    
    </>
  )
   
}