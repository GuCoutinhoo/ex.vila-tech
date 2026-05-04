
import React from 'react';
import { Smartphone, ChevronRight, Zap } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid -z-10 opacity-30"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500 rounded-full blur-[180px] opacity-[0.07] -z-10 animate-pulse"></div>

      <div className="container mx-auto px-8 md:px-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/5 border border-sky-400/20 text-sky-200 text-xs font-bold tracking-widest uppercase mb-6 animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300"></span>
            </span>
            Técnicos Especialistas
          </div>
          
          <h1 className="font-heading text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight text-white">
            Seu celular quebrou? <br />
            <span className="text-gradient">A Vila Tech resolve.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Conserto rápido, seguro e com garantia. Não deixe seu aparelho nas mãos de qualquer um. Tecnologia e precisão para o seu dia a dia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de falar com um técnico sobre um reparo urgente na Vila Tech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-sky-50 text-[#0a0a0c] font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_20px_rgba(125,211,252,0.2)]"
            >
              Falar com um técnico agora
              <ChevronRight className="w-5 h-5" />
            </a>
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de solicitar um orçamento grátis na Vila Tech para o meu aparelho.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl transition-all"
            >
              Solicitar orçamento grátis
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">5.0</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Avaliação Google</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">1h</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Média Reparo</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">90d</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Garantia Total</div>
            </div>
          </div>
        </div>
        
        <div className="relative hidden lg:flex justify-center items-center">
          <div className="relative z-10 animate-[float_6s_ease-in-out_infinite] w-full max-w-[280px] mx-auto">
             <div className="bg-gradient-to-tr from-gray-900 to-black p-1 rounded-[3rem] shadow-2xl border border-white/10 overflow-hidden">
                <div className="bg-[#0a0a0c] rounded-[2.8rem] overflow-hidden aspect-[9/19] relative">
                    <div className="absolute inset-0 bg-grid opacity-20"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                       <div className="relative flex items-center justify-center mb-6">
                          <div className="absolute inset-0 bg-sky-400 blur-2xl opacity-20"></div>
                          <div className="relative bg-[#0a0a0c] border border-sky-400/20 w-20 h-20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(125,211,252,0.1)]">
                            <Zap className="w-10 h-10 text-sky-300 fill-sky-300/10" />
                          </div>
                       </div>
                       <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-sky-300/50 to-transparent mb-6"></div>
                       <p className="font-heading text-2xl font-black uppercase tracking-tighter text-white leading-tight">Vila Tech</p>
                       <p className="text-[10px] text-sky-400/80 font-bold uppercase tracking-[0.4em] mt-2 opacity-80">Precision Repair</p>
                    </div>
                </div>
             </div>
             {/* Decorative circles adjusted to the mockup size */}
             <div className="absolute -top-6 -right-6 w-32 h-32 border border-sky-400/10 rounded-full animate-spin-slow"></div>
             <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-sky-400/5 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;