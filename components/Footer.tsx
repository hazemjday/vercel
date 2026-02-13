import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#333333] text-white pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase">Our Company</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">Who we are</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Press</a></li>
            <li><a href="#" className="hover:underline">Sustainability</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase">Help</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 uppercase">Services</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">Idea Validation</a></li>
            <li><a href="#" className="hover:underline">Market Research</a></li>
            <li><a href="#" className="hover:underline">Pitch Deck Review</a></li>
            <li><a href="#" className="hover:underline">Workshops</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 uppercase">Follow Us</h4>
          <div className="flex space-x-4 mb-6">
            <div className="bg-gray-600 p-2 rounded-full hover:bg-decathlon-blue cursor-pointer transition-colors"><Facebook className="w-5 h-5" /></div>
            <div className="bg-gray-600 p-2 rounded-full hover:bg-decathlon-blue cursor-pointer transition-colors"><Twitter className="w-5 h-5" /></div>
            <div className="bg-gray-600 p-2 rounded-full hover:bg-decathlon-blue cursor-pointer transition-colors"><Instagram className="w-5 h-5" /></div>
            <div className="bg-gray-600 p-2 rounded-full hover:bg-decathlon-blue cursor-pointer transition-colors"><Youtube className="w-5 h-5" /></div>
          </div>
          <p className="text-xs text-gray-400">© 2024 StartupFit Analyzer. All rights reserved.</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        *Success percentages are AI-generated estimates and do not guarantee actual business outcomes.
      </div>
    </footer>
  );
};