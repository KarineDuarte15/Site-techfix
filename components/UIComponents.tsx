import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'white';
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
  href?: string;
}

export const WhatsAppButton: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  fullWidth = false,
  href = WHATSAPP_LINK
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-4 text-base font-bold transition-all duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-whatsapp-500 hover:bg-whatsapp-600 text-white focus:ring-whatsapp-500 shadow-green-200/50",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white/10",
    white: "bg-white text-brand-900 hover:bg-slate-100 shadow-slate-200/50"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 w-5 h-5" />
    </a>
  );
};

export const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
    <div className={`h-1.5 w-20 bg-brand-600 rounded-full mt-4 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-slate-100 ${className}`}>
    {children}
  </div>
);