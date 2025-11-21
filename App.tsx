import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <Services />
        <Features />
        <Testimonials />
        
        {/* CTA Break Section */}
        <section className="bg-brand-900 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Seu celular não pode esperar. Nem você.
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Junte-se a mais de 1.500 clientes satisfeitos. Recupere seu aparelho hoje mesmo.
            </p>
            <a 
              href="https://wa.me/5511999999999"
              className="inline-block bg-white text-brand-900 font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-slate-100 transition-colors"
            >
              Falar com Especialista Agora
            </a>
          </div>
        </section>

        <FAQ />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;