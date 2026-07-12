import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export default function Logo({ className = '', variant = 'dark', showTagline = true }: LogoProps) {
  // Variant dark: Logo meant for light background (we want dark navy text)
  // Variant light: Logo meant for dark background (we want white text)
  const textColor = variant === 'dark' ? 'text-[#0B1945]' : 'text-white';
  const tagColor = variant === 'dark' ? 'text-gray-500' : 'text-blue-200';
  
  // Direct official high-resolution logo image URL from user's Cloudinary collection
  const logoImageUrl = 'https://res.cloudinary.com/dbkcbrvjq/image/upload/v1781498095/Plan_de_travail_1_1_2_kjtpeu.jpg';

  return (
    <div className={`flex items-center gap-2 select-none ${className}`} id="ouattish-logo-container">
      {/* High-fidelity official logo image framed in a modern app-icon container */}
      <div 
        className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-gray-100/85 shadow-sm overflow-hidden p-0.5 shrink-0 transition-transform duration-300 hover:scale-105" 
        id="logo-brand-icon"
      >
        <img
          src={logoImageUrl}
          alt="Ouattish Brand Icon"
          className="w-full h-full object-cover rounded-lg"
          referrerPolicy="no-referrer"
          id="ouattish-brand-logo-img"
        />
      </div>

      {/* Brand Text alignment */}
      <div className="flex flex-col items-start justify-center" id="logo-text-details">
        <span className={`font-sans font-black text-xl tracking-tight leading-none ${textColor}`}>
          Ouattish
        </span>
        {showTagline && (
          <span className={`text-[8px] font-sans font-bold tracking-[0.22em] mt-1.5 uppercase leading-none ${tagColor} transition-colors duration-200`}>
            Training Revolution
          </span>
        )}
      </div>
    </div>
  );
}

