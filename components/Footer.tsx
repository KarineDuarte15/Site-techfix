import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { COMPANY_NAME, WHATSAPP_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">TECH<span className="text-brand-500">FIX</span></h3>
            <p className="text-sm leading-relaxed opacity-80">
              Assistência técnica especializada com padrão de qualidade premium. 
              Seu aparelho em boas mãos, com rapidez e segurança.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Troca de Tela</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Troca de Bateria</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Reparo de Placa</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Banho Químico</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 text-brand-500 flex-shrink-0" />
                <span>Av. Paulista, 1000 - Sala 42<br />São Paulo - SP</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-brand-500 flex-shrink-0" />
                <a href={WHATSAPP_LINK}>(11) 99999-9999</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-brand-500 flex-shrink-0" />
                <span>contato@techfix.com.br</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Horário</h4>
            <p className="text-sm mb-2">Segunda a Sexta: 09h às 19h</p>
            <p className="text-sm">Sábado: 09h às 13h</p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={24} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Política de Privacidade</a>
            <a href="#" className="hover:text-white">Termos de Uso</a>
          </div>
        </div>
        
        {/* Compliance Text for Ads */}
        <div className="mt-8 text-[10px] text-slate-600 text-center max-w-4xl mx-auto">
          <p>
            A TechFix é uma assistência técnica independente e não possui vínculo oficial com Apple Inc., Samsung Electronics Co. ou Xiaomi Corporation. 
            Todas as marcas registradas citadas são de propriedade de seus respectivos donos e usadas aqui apenas para fins descritivos de compatibilidade de serviços.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;