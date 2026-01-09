import Link from "next/link";

import { ChevronDown } from 'lucide-react';

interface ScrollDownProps {
  targetId: string; 
}

export const ScrollDown = ({ targetId }: ScrollDownProps) => {
  return (
    <Link
      href={`#${targetId}`}
      aria-label="Scroll to the next section"
      className="group absolute bottom-10 left-1/2 -translate-x-1/2 transition-transform duration-300 hover:scale-110">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-300 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:border-[#8B2F2F] group-hover:bg-[#8B2F2F] animate-bounce">
        <ChevronDown 
          className="h-6 w-6 text-slate-500 transition-colors duration-300 group-hover:text-white" 
          strokeWidth={2}
        />
      </div>
    </Link>
  );
};