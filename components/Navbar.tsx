import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || isMobileMenuOpen 
      ? 'bg-brand-red shadow-candy py-2' 
      : 'bg-transparent py-4'
  }`;

  // Always white text on the red navbar for high contrast/brand look
  const textClasses = 'text-white';

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center cursor-pointer transform hover:scale-105 transition-transform" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="h-12 w-12 rounded-full bg-brand-yellow flex items-center justify-center mr-3 shadow-lg border-2 border-white">
              <ShoppingBag size={24} className="text-brand-red" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold tracking-wide font-display ${textClasses} drop-shadow-sm`}>
                Bären-Treff
              </h1>
              <span className={`text-sm block font-body font-bold ${textClasses} opacity-90`}>
                Heidelberg
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-4">
            {['Sortiment', 'Philosophie', 'Besuch', 'Kontakt'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`px-5 py-2 rounded-full font-bold text-base transition-all duration-300 ${textClasses} hover:bg-white hover:text-brand-red hover:shadow-lg`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${textClasses} focus:outline-none p-2 rounded-full hover:bg-white/20`}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-red absolute top-full left-0 w-full shadow-xl border-t border-white/10">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {['Sortiment', 'Philosophie', 'Besuch', 'Kontakt'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-center px-3 py-4 text-white font-display font-bold text-xl hover:bg-white hover:text-brand-red rounded-xl transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;