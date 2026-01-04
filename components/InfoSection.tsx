import React from 'react';
import { Clock, Baby, MapPin, Coins } from 'lucide-react';

const InfoSection: React.FC = () => {
  return (
    <section id="besuch" className="py-20 bg-brand-red relative">
        {/* Wave Top */}
       <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-20 transform rotate-180">
        <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFBEB"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <h2 className="text-center text-white text-4xl font-display font-black mb-12 drop-shadow-md">
            Besuch uns!
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Hours */}
          <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-brand-yellow text-brand-dark rounded-full flex items-center justify-center mb-4 shadow-md border-4 border-white">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">Öffnungszeiten</h3>
            <ul className="space-y-2 text-gray-600 font-medium text-base w-full">
              <li className="flex justify-between border-b border-gray-100 pb-1">
                <span className="font-bold">Mo - Fr:</span>
                <span>11:00 - 19:00</span>
              </li>
              <li className="flex justify-between border-b border-gray-100 pb-1">
                <span className="font-bold">Samstag:</span>
                <span>11:00 - 19:00</span>
              </li>
              <li className="flex justify-between text-brand-red">
                <span className="font-black">Sonntag:</span>
                <span>12:00 - 19:00</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Family Friendly */}
          <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-brand-blue"></div>
            <div className="w-16 h-16 bg-brand-blue text-white rounded-full flex items-center justify-center mb-4 shadow-md border-4 border-white">
              <Baby size={32} />
            </div>
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">Für Familien</h3>
            <p className="text-gray-600 font-medium text-base leading-relaxed">
              Kinderwagen sind willkommen! Wir haben Platz und eine kleine Probier-Überraschung für die Kleinen.
            </p>
          </div>

           {/* Card 3: Payment (Restored) */}
           <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-brand-yellow"></div>
            <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mb-4 shadow-md border-4 border-white">
              <Coins size={32} />
            </div>
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">Urig & Einfach</h3>
            <p className="text-gray-600 font-medium text-base leading-relaxed">
              Wir akzeptieren Barzahlung für Ihren schnellen Gummibärchen-Snack. Ganz traditionell.
            </p>
          </div>

          {/* Card 4: Location */}
          <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-brand-red text-white rounded-full flex items-center justify-center mb-4 shadow-md border-4 border-white">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">Top Lage</h3>
            <p className="text-gray-600 font-medium text-base leading-relaxed mb-2">
              Direkt am Uniplatz. Ideal für einen süßen Stopp beim Stadtbummel.
            </p>
            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase tracking-wider font-bold text-xs">
              Barrierefrei
            </span>
          </div>

        </div>
      </div>
      
       {/* Wave Bottom */}
       <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  );
};

export default InfoSection;