import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="kontakt" className="bg-brand-dark text-white pt-20 pb-10 relative">
       {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-red via-brand-yellow to-brand-blue"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-display font-black text-brand-yellow mb-6">Bären-Treff Heidelberg</h2>
              <p className="text-gray-300 max-w-md leading-relaxed font-medium text-lg">
                Der süßeste Ort in der Heidelberger Altstadt. Wir freuen uns auf deinen Besuch!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <span className="text-gray-200 font-bold text-lg">Hauptstraße 144, 69117 Heidelberg</span>
              </div>
              
              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-colors">
                 <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <span className="text-gray-200 font-bold text-lg">+49 6221 1234567</span>
              </div>

              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-colors">
                 <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <span className="text-gray-200 font-bold text-lg">heidelberg@baeren-treff.de</span>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="w-full h-72 md:h-full min-h-[350px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-[1.01] transition-transform duration-300">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2594.3941432194386!2d8.710189976472254!3d49.410652971397855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797c10508c9096f%3A0x640b7843372c0c7a!2sHauptstra%C3%9Fe%20144%2C%2069117%20Heidelberg!5e0!3m2!1sen!2sde!4v1715611200000!5m2!1sen!2sde"
              title="Bären-Treff Heidelberg Standort"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bären-Treff Heidelberg. Mit Liebe gemacht.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-yellow transition-colors">Impressum</a>
            <a href="#" className="hover:text-brand-yellow transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;