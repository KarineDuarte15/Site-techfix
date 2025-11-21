import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { WHATSAPP_LINK, COMPANY_NAME } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect border-b border-slate-200 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className={`text-2xl font-extrabold tracking-tighter ${isScrolled ? 'text-brand-900' : 'text-white shadow-black/10 drop-shadow-md'}`}>
              TECH<span className="text-brand-500">FIX</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Serviços', 'Como Funciona', 'Depoimentos', 'FAQ'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-medium hover:text-brand-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-100 hover:text-white'}`}
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-colors shadow-lg flex items-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              Falar com Técnico
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 absolute top-full left-0 right-0 p-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            {['Serviços', 'Como Funciona', 'Depoimentos', 'FAQ'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-600 font-medium text-lg py-2 border-b border-slate-50"
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="bg-whatsapp-500 text-center text-white py-3 rounded-lg font-bold"
            >
              Orçamento via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;