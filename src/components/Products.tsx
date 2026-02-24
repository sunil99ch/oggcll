import React from 'react';
import { motion } from 'framer-motion';
import { Milk, ShoppingBag, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Fresh Milk",
    description: "Pure, unadulterated cow and buffalo milk rich in nutrients.",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800",
    icon: <Milk className="text-blue-500" />
  },
  {
    id: 2,
    name: "Creamy Curd",
    description: "Thick, delicious curd made from fresh milk using traditional methods.",
    image: "https://images.dualite.app/73ad3412-2e22-4c6e-98ee-0130e84bb47f/oggcl-092f21cb-5d72-40fc-b159-b46d059e0d3c.webp",
    icon: <ShoppingBag className="text-blue-500" />
  },
  {
    id: 3,
    name: "Pure Mawa (Khoya)",
    description: "Rich and granular Mawa perfect for your traditional Indian sweets.",
    image: "https://images.dualite.app/73ad3412-2e22-4c6e-98ee-0130e84bb47f/mawaa-137ce14c-ec7c-4373-925d-5df6ef98d23c.webp",
    icon: <Star className="text-blue-500" />
  },
  {
    id: 4,
    name: "Desi Ghee",
    description: "Aromatic and healthy Desi Ghee to enhance the taste of your meals.",
    image: "https://images.dualite.app/73ad3412-2e22-4c6e-98ee-0130e84bb47f/ghee-c9b03f8e-379c-4541-a483-e3961f7f2128.webp",
    icon: <Star className="text-blue-500" />
  }
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Premium Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We bring you the finest dairy products processed with care and hygiene. 
            From our farm to your table, purity is guaranteed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-48 overflow-hidden relative group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md">
                  {product.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <a 
                  href="#contact"
                  className="block w-full text-center py-2 border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition font-medium"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
