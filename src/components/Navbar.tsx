import React, { useState } from 'react';
import Logo from './Logo';
import { Menu, X, Globe, LogIn } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'programs', label: 'Programmes' },
    { id: 'pricing', label: 'Tarifs' },
    { id: 'lms', label: 'Espace Apprenant (LMS)' },
    { id: 'blog', label: 'Blog & FAQ' },
    { id: 'admin', label: 'Admin 🛠️' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs" id="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo element from brand brochure */}
          <button onClick={() => onSectionChange('home')} className="flex items-center cursor-pointer focus:outline-none">
            <Logo variant="dark" showTagline={true} />
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1.5" id="nav-desktop-links">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-white bg-[#0B1945]'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="bg-blue-50 text-blue-700 px-3 py-1 bg-opacity-80 rounded-full text-[10.5px] font-extrabold flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              GMT +0
            </div>

            <button
              onClick={() => onSectionChange('register')}
              className="bg-[#1A73E8] hover:bg-[#F4A300] hover:text-[#0B1945] text-white text-xs font-black uppercase tracking-wider px-5 py-3 rounded-xl transition duration-300 shadow-md shadow-blue-100 flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              S'inscrire / Test de niveau
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => onSectionChange('register')}
              className="bg-[#1A73E8] text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-lg cursor-pointer"
            >
              Test
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer links */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white py-4 px-4 space-y-2 shadow-inner" id="nav-mobile-drawer">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                onSectionChange(item.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${
                activeSection === item.id
                  ? 'bg-[#0B1945] text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onSectionChange('register');
                setIsOpen(false);
              }}
              className="w-full text-center py-3.5 bg-[#1A73E8] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-black text-xs uppercase rounded-xl shadow transition"
            >
              Faire le Test de Niveau Libre
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
