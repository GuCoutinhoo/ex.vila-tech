
import React from 'react';
import { AlertCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Urgency: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-8 md:px-16">
        <div className="bg-gradient-to-r from-sky-400/10 to-transparent border border-sky-400/20 p-8 md:p-12 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <AlertCircle className="w-48 h-48 text-sky-400" />
          </div>
          
          <div className="relative z-10 max-w-2xl text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-heading font-black mb-4 uppercase tracking-tighter text-white">Não deixe para amanhã</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Quanto mais você espera com um celular danificado, maior pode ser o prejuízo interno. Infiltrações e oxidação não esperam. Proteja seu investimento hoje com quem entende de verdade.
            </p>
          </div>
          
          <div className="relative z-10">
            <a 
              href={getWhatsAppUrl("URGENTE: Meu celular está com problema e preciso de um especialista agora.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white text-black font-black uppercase text-sm tracking-widest hover:bg-sky-50 transition-all rounded-xl shadow-2xl inline-block"
            >
              Falar com especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Urgency;
