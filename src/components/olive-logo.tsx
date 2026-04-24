import React from 'react';

export function OliveLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-headline font-bold text-xl text-primary group ${className}`}>
      <div className="relative w-8 h-8 flex items-center justify-center bg-primary rounded-full overflow-hidden transition-transform group-hover:scale-110">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-secondary"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 2c-2.5 4-3 5.5-4.1 11.2A7 7 0 0 1 11 20Z" />
          <path d="M11 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="currentColor" />
        </svg>
      </div>
      <span className="tracking-tight text-primary">Internship<span className="text-secondary font-extrabold">(Olive)</span></span>
    </div>
  );
}
