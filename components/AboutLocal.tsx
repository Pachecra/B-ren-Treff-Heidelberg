import React from 'react';
import { Heart, MapPin, Smile } from 'lucide-react';

const AboutLocal: React.FC = () => {
  return (
    <section id="philosophie" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative Blob */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-yellow/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-red/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight text-brand-dark">
              Mehr als nur <br/>
              <span className="text-brand-red transform rotate-2 inline-block">Süßkram.</span>
            </h2>
            
            <p className="text-gray-600 text-xl font-medium leading-relaxed">
              Mitten in Heidelberg findest du unser kleines Paradies. Wir sind ein Familienbetrieb mit Herz und einer riesigen Auswahl an Premium-Fruchtgummis. Perfekt als Souvenir oder Nervennahrung für den Stadtbummel.
            </p>

            <div className="space-y-6 mt-8">
              <div className="flex items-center bg-brand-cream p-4 rounded-2xl border-l-8 border-brand-yellow shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 bg-white p-3 rounded-full shadow-sm">
                  <Smile className="text-brand-red" size={28} />
                </div>
                <div className="ml-4">
                  <h4 className="text-xl font-bold font-display text-brand-dark">Persönliche Beratung</h4>
                  <p className="text-gray-500 font-medium">Wir finden genau deine Lieblingssorte!</p>
                </div>
              </div>

              <div className="flex items-center bg-brand-cream p-4 rounded-2xl border-l-8 border-brand-red shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 bg-white p-3 rounded-full shadow-sm">
                  <Heart className="text-brand-red" size={28} />
                </div>
                <div className="ml-4">
                  <h4 className="text-xl font-bold font-display text-brand-dark">Das perfekte Geschenk</h4>
                  <p className="text-gray-500 font-medium">Vergiss Magnete. Bring Bären mit!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            {/* Playful Blob Image - Smaller alternative */}
            <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-brand-yellow rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <div className="relative w-full h-full overflow-hidden rounded-[40%_60%_70%_30%/40%_50%_60%_50%] border-4 border-white shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-500">
                    <img 
                    src="https://img.freepik.com/fotos-premium/nahaufnahme-von-bunten-suessigkeiten-im-laden_1048944-1787015.jpg" 
                    alt="Bunte Auswahl" 
                    className="w-full h-full object-cover scale-110"
                    />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg transform -rotate-6 z-20">
                     <div className="flex items-center gap-2 text-brand-red font-black font-display text-xl">
                        <MapPin size={24} />
                        <span>Altstadt</span>
                     </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutLocal;