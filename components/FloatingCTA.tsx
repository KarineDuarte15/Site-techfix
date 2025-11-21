import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center bg-whatsapp-500 hover:bg-whatsapp-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      aria-label="Falar no WhatsApp"
    >
      <Phone className="w-8 h-8 fill-current" />
      <span className="absolute right-full mr-3 bg-white text-slate-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md whitespace-nowrap hidden md:block">
        Orçamento Rápido
      </span>
    </a>
  );
};

export default FloatingCTA;