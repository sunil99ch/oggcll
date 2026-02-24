import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-gray-800 pb-8">
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">OGGCL<span className="text-yellow-500">DAIRY</span></h3>
            <p className="text-sm leading-relaxed">
              Our Golden Future Dairy Private Ltd is dedicated to delivering the purest dairy products to your doorstep. 
              Quality and trust are our core values.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-yellow-400 transition">Home</a></li>
              <li><a href="#products" className="hover:text-yellow-400 transition">Our Products</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition">Certificate</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition"><Facebook size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition"><Instagram size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-400 transition"><Twitter size={20} /></a>
            </div>
            <p className="text-xs text-gray-500">
              Sonbarsha Balapar, Gorakhpur
            </p>
          </div>

        </div>
        
        <div className="text-center text-sm text-gray-500">
          &copy; 2025 Our Golden Future Dairy Private Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
