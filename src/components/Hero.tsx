import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=2000" 
          alt="Dairy Farm" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Pure & Fresh Dairy <br />
            <span className="text-yellow-400">Straight from Nature</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-100">
            Experience the taste of purity with Our Golden Future Dairy. 
            Wholesome Milk, Curd, Mawa, and more.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#products" 
              className="px-8 py-3 bg-yellow-500 text-blue-900 rounded-full font-bold text-lg hover:bg-yellow-400 transition flex items-center justify-center"
            >
              View Products
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition flex items-center justify-center"
            >
              Contact Us <ArrowRight className="ml-2" size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
