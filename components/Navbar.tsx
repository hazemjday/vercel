import React from 'react';
import { Lightbulb, Search, ShoppingCart, User, Menu, Lock } from 'lucide-react';

interface Props {
  onHomeClick: () => void;
  onAdminClick: () => void;
  onSavedIdeasClick: () => void;
  savedCount: number;
}

export const Navbar: React.FC<Props> = ({ onHomeClick, onAdminClick, onSavedIdeasClick, savedCount }) => {
  return (
    <nav className="bg-decathlon-blue text-white shadow-md sticky top-0 z-50">
      {/* Top Utility Bar - Mobile Hidden */}
      <div className="hidden md:flex justify-end px-6 py-1 text-xs bg-[#0070A8] space-x-4">
        <a href="#" className="hover:underline">Find a Store</a>
        <a href="#" className="hover:underline">Help & Contact</a>
      </div>

      {/* Main Navbar */}
      <div className="flex items-center justify-between px-4 py-3 md:px-8 h-16 md:h-20">
        
        {/* Logo & Mobile Menu */}
        <div className="flex items-center space-x-4">
          <button className="md:hidden p-1">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2 cursor-pointer" onClick={onHomeClick}>
             <div className="bg-white text-decathlon-blue px-2 py-1 rounded-sm flex items-center justify-center">
                 {/* Custom Nike-style Swoosh Logo */}
                <svg viewBox="0 0 24 24" className="w-8 h-4 md:w-12 md:h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21.5 7.5C14.5 14.5 8 15 2.5 11.5C8 17 16 16.5 21.5 7.5Z" />
                </svg>
             </div>
          </div>
        </div>

       

        {/* User Actions */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <div 
            onClick={onAdminClick}
            className="flex flex-col items-center cursor-pointer hover:text-decathlon-yellow transition-colors group"
          >
            <Lock className="w-5 h-5 md:w-6 md:h-6 mb-1" />
            <span className="text-[10px] md:text-xs font-bold hidden md:block group-hover:underline">ADMIN</span>
          </div>
          
          <div className="flex flex-col items-center cursor-pointer hover:text-decathlon-yellow transition-colors group">
            <User className="w-5 h-5 md:w-6 md:h-6 mb-1" />
            <span className="text-[10px] md:text-xs font-bold hidden md:block group-hover:underline">MY PROFILE</span>
          </div>

          <div 
            onClick={onSavedIdeasClick}
            className="flex flex-col items-center cursor-pointer hover:text-decathlon-yellow transition-colors group relative"
          >
            <div className="relative">
                <Lightbulb className="w-5 h-5 md:w-6 md:h-6 mb-1" />
                {savedCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-decathlon-yellow text-decathlon-blue text-[10px] font-bold px-1 rounded-full animate-pulse">
                        {savedCount}
                    </span>
                )}
            </div>
            <span className="text-[10px] md:text-xs font-bold hidden md:block group-hover:underline">SAVED IDEAS</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer hover:text-decathlon-yellow transition-colors group">
            <div className="relative">
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 mb-1" />
                <span className="absolute -top-1 -right-1 bg-decathlon-yellow text-decathlon-blue text-[10px] font-bold px-1 rounded-full">0</span>
            </div>
            <span className="text-[10px] md:text-xs font-bold hidden md:block group-hover:underline">CART</span>
          </div>
        </div>
      </div>
      
      {/* Mobile Search Bar - Visible only on small screens */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
            <input 
                type="text" 
                placeholder="Search ideas..." 
                className="w-full h-10 pl-4 pr-10 rounded-sm text-decathlon-text focus:outline-none"
            />
             <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-500" />
        </div>
      </div>

    
    </nav>
  );
};