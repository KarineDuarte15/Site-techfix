
import React from 'react';
import { Star, CheckCircle2, Clock } from 'lucide-react';
import { WhatsAppButton } from './UIComponents';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-900">
      {/* Background Overlay Gradient */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092918056-0c4c58a8bfa4?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      
      {/* Main dark background to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/90 via-brand-900 to-brand-900"></div>
      
      {/* Bottom fade transition - positioned at the very bottom to blend with next section without covering content */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Social Proof Badge */}
        <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-8 border border-white/20">
          <div className="flex space-x-1 mr-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
            ))}
          </div>
          <span className="text-sm text-white font-medium">+1.500 Celulares Reparados</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
          Seu Celular Novo de Novo <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Em Até 40 Minutos
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Assistência técnica especializada Apple, Samsung e Xiaomi. 
          Trocamos sua tela ou bateria na hora, com peças de alta qualidade e 
          <strong> garantia de 90 dias</strong>.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <WhatsAppButton className="w-full sm:w-auto text-lg px-8 py-4">
            Solicitar Orçamento Rápido
          </WhatsAppButton>
          <span className="text-slate-400 text-sm sm:hidden">Resposta em menos de 5 minutos</span>
        </div>

        {/* Benefits Bar */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-12 text-slate-300 text-sm md:text-base font-medium">
          <div className="flex items-center bg-brand-800/50 px-4 py-2 rounded-lg backdrop-blur-md border border-white/5">
            <Clock className="w-5 h-5 mr-2 text-blue-400" />
            <span>Pronto em 40min</span>
          </div>
          <div className="flex items-center bg-brand-800/50 px-4 py-2 rounded-lg backdrop-blur-md border border-white/5">
            <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
            <span>Peças com Garantia</span>
          </div>
          <div className="flex items-center bg-brand-800/50 px-4 py-2 rounded-lg backdrop-blur-md border border-white/5">
            <CheckCircle2 className="w-5 h-5 mr-2 text-purple-400" />
            <span>Técnicos Certificados</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
