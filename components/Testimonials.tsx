import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { SectionTitle, Card } from './UIComponents';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="O que nossos clientes dizem" 
          subtitle="Transparência e qualidade são nossa prioridade. Veja a experiência de quem já consertou conosco."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <Card key={index} className="bg-white border-none shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 mb-6 italic">"{item.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                    {item.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.device}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;