import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

export default function Certificate() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="flex items-center mb-4">
              <Award className="text-yellow-500 mr-2" size={32} />
              <span className="text-blue-900 font-bold tracking-wider uppercase">About Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Golden Future Dairy Private Limited
            </h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              We are a registered dairy company committed to providing high-quality, unadulterated dairy products to our community. 
              Our mission is to ensure every household has access to fresh Milk, Curd, and sweets made from pure ingredients.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Government Registered Company",
                "100% Pure & Organic Products",
                "Hygenic Processing & Packaging",
                "Trusted by Local Community"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Certificate Image */}
          <motion.div 
            className="lg:w-1/2 bg-gray-100 p-4 rounded-xl shadow-inner"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white p-2 rounded-lg shadow-lg border border-gray-200">
              <h3 className="text-center text-gray-500 text-sm mb-2 font-medium uppercase tracking-widest">Certificate of Incorporation</h3>
              {/* Using the user provided image URL */}
              <img 
                src="https://images.dualite.app/73ad3412-2e22-4c6e-98ee-0130e84bb47f/asset-37704194-0c30-41cd-90a3-d486a18f9892.webp" 
                alt="Certificate of Incorporation - Our Golden Future Dairy Private Ltd" 
                className="w-full h-auto rounded border border-gray-100"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
