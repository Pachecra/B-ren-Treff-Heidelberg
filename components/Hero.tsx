import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center">
      {/* Background Image - Storefront */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://pupudog.com/wp-content/uploads/2015/07/DSC1507.jpg')` 
        }}
      >
        {/* Gradient Overlay - Red Tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/60 via-brand-dark/20 to-brand-red/70"></div>
      </div>

      {/* Background Text "Bären-Treff" */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none z-0">
        <span className="text-[15vw] md:text-[18vw] font-display font-black text-white opacity-10 whitespace-nowrap transform -rotate-6 blur-sm">
          Bären-Treff
        </span>
      </div>

      <div className="relative z-10 w-full flex flex-col justify-center items-center text-center px-4 mt-16">
        <div className="bg-white/10 backdrop-blur-sm p-6 md:p-10 rounded-[3rem] border-4 border-white/20 shadow-2xl transform hover:scale-105 transition-transform duration-700">
            <span className="inline-block bg-brand-yellow text-brand-red px-6 py-2 rounded-full font-display font-bold text-lg mb-6 shadow-md animate-bounce">
            🍬 Seit 1996 in der Altstadt
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-display font-black mb-6 leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
            Heidelbergs <br/>
            <span className="text-brand-yellow drop-shadow-md text-6xl md:text-8xl lg:text-9xl">süßeste</span> Adresse.
            </h1>
            
            <p className="text-white text-xl md:text-2xl font-bold font-body max-w-2xl mx-auto mb-8 drop-shadow-md">
            Hauptstraße 144 – Wo Gummibärchen-Träume wahr werden.
            </p>
            
            <button 
            onClick={() => document.getElementById('sortiment')?.scrollIntoView({ behavior: 'smooth' })}
            className="group bg-brand-red text-white border-4 border-white hover:bg-brand-yellow hover:text-brand-red hover:border-brand-yellow transition-all duration-300 px-10 py-5 rounded-full font-display font-black text-xl shadow-xl transform hover:-translate-y-2"
            >
            Jetzt Probieren!
            </button>
        </div>
      </div>

      {/* Wave Divider at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-brand-cream"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;