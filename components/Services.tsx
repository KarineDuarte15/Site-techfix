import React from 'react';
import { SERVICES } from '../constants';
import { SectionTitle, Card, WhatsAppButton } from './UIComponents';

const Services: React.FC = () => {
  return (
    <section id="serviços" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Resolvemos Seu Problema Hoje" 
          subtitle="Não fique desconectado. Oferecemos manutenção completa para todas as marcas com agilidade e transparência."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {SERVICES.map((service, index) => (
            <Card key={index} className="h-full flex flex-col items-center text-center hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center bg-white rounded-2xl p-8 shadow-sm border border-slate-200 max-w-4xl mx-auto">
          <p className="text-lg text-slate-800 font-medium mb-4">
            Seu problema não está na lista? Fale conosco!
          </p>
          <div className="flex justify-center">
            <WhatsAppButton variant="outline" className="!text-brand-600 !border-brand-600 hover:!bg-brand-50">
              Consultar Outros Defeitos
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;