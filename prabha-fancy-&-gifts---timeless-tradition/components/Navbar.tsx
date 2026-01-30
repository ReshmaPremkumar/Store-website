
import React from 'react';
import { THEME } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onAssistantClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onAssistantClick }) => {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
      <div className="bg-[#fcf8e3] text-gray-500 text-[10px] md:text-xs px-4 md:px-12 py-1 text-right italic">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | 10:15 AM
      </div>
      
      <div className="flex flex-col items-center py-6">
        <h1 className="font-serif text-3xl md:text-5xl text-[#b8860b] italic mb-6 cursor-pointer hover:opacity-80 transition-opacity">
          Prabha Fancy & Gifts
        </h1>
        
        <nav className="w-full">
          <ul className="flex justify-center items-center gap-6 md:gap-10 text-sm md:text-base font-medium text-gray-600">
            <li><a href="#new" className="hover:text-[#800000] transition-colors uppercase tracking-widest">New Arrivals</a></li>
            <li><a href="#collections" className="hover:text-[#800000] transition-colors uppercase tracking-widest">Collections</a></li>
            <li className="hidden md:block">
               <button 
                onClick={onAssistantClick}
                className="bg-[#b8860b]/10 text-[#b8860b] px-4 py-1 rounded-full border border-[#b8860b]/20 flex items-center gap-2 hover:bg-[#b8860b] hover:text-white transition-all"
               >
                 ✨ Gift Assistant
               </button>
            </li>
            <li><a href="#contact" className="hover:text-[#800000] transition-colors uppercase tracking-widest">Contact</a></li>
            <li>
              <button 
                onClick={onCartClick}
                className="relative group p-2"
              >
                <span className="text-2xl group-hover:scale-110 inline-block transition-transform">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#800000] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
