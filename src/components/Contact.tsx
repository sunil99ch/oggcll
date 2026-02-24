import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
            <p className="text-blue-200 mb-8">
              Have questions about our products or want to place a bulk order? 
              Reach out to us today!
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-800 p-3 rounded-lg mr-4">
                  <MapPin className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Our Location</h3>
                  <p className="text-blue-200">Sonbarsha Balapar,<br />Gorakhpur, Uttar Pradesh</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-800 p-3 rounded-lg mr-4">
                  <Phone className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Phone Number</h3>
                  <p className="text-blue-200">
                    <a href="tel:9235419407" className="hover:text-white transition">9235419407</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-800 p-3 rounded-lg mr-4">
                  <Mail className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email Address</h3>
                  <p className="text-blue-200 break-all">
                    <a href="mailto:bslisschauhan12@gmail.com" className="hover:text-white transition">bslisschauhan12@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-800 p-3 rounded-lg mr-4">
                  <Clock className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Working Hours</h3>
                  <p className="text-blue-200">Mon - Sun: 6:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-blue-900">Send us a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="+91 98765 43210" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="I am interested in..."></textarea>
              </div>

              <button type="submit" className="w-full bg-yellow-500 text-blue-900 font-bold py-3 rounded-lg hover:bg-yellow-400 transition shadow-md">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
