import React from 'react';
import { BENEFITS } from '../constants';
import { SectionTitle } from './UIComponents';

const Features: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Benefits List */}
          <div>
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Por que escolher a <span className="text-brand-600">TechFix?</span>
              </h2>
              <p className="text-lg text-slate-600">
                Sabemos que seu celular é essencial para trabalho e lazer. Nossa missão é devolver sua conexão com o mundo o mais rápido possível.
              </p>
            </div>

            <div className="space-y-8">
              {BENEFITS.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand-100 text-brand-600">
                      <benefit.icon size={24} />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-slate-900">{benefit.title}</h3>
                    <p className="mt-1 text-slate-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Process Steps (Visual) */}
          <div className="relative">
             {/* Decorative image background */}
            <div className="absolute inset-0 bg-brand-600 rounded-3xl transform rotate-3 opacity-10"></div>
            <div className="relative bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Como funciona nosso atendimento</h3>
              
              <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:h-full before:w-0.5 before:bg-slate-200">
                
                <div className="relative pl-12">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white font-bold ring-4 ring-white">1</span>
                  <h4 className="text-lg font-bold text-slate-900">Orçamento via WhatsApp</h4>
                  <p className="text-slate-600 text-sm">Você descreve o problema e passamos uma estimativa de valor na hora.</p>
                </div>

                <div className="relative pl-12">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white font-bold ring-4 ring-white">2</span>
                  <h4 className="text-lg font-bold text-slate-900">Entrega ou Busca</h4>
                  <p className="text-slate-600 text-sm">Venha até a loja ou solicite nosso serviço de busca segura.</p>
                </div>

                <div className="relative pl-12">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white font-bold ring-4 ring-white">3</span>
                  <h4 className="text-lg font-bold text-slate-900">Reparo Expresso</h4>
                  <p className="text-slate-600 text-sm">Técnicos certificados realizam o conserto. Testamos tudo antes de devolver.</p>
                </div>

                <div className="relative pl-12">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-whatsapp-500 text-white font-bold ring-4 ring-white">4</span>
                  <h4 className="text-lg font-bold text-slate-900">Pronto!</h4>
                  <p className="text-slate-600 text-sm">Você recebe seu aparelho novo de novo, com garantia de 90 dias.</p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;