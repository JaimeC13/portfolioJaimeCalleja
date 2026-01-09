import type { Metadata } from "next";
import {Inter} from "next/font/google";
import "./globals.css";



export const metadata: Metadata = {
  title: "Jaime Calleja",
  description: "portafolio jaime calleja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#min-h-screen bg-[#1B1B1B] bg-[radial-gradient(circle_at_center,_#333333_0%,_#1B1B1B_70%)]">
        {children}
      </body>
    </html>
  );
}
