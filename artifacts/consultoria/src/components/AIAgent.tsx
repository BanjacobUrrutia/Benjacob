import React, { useEffect, useRef, useState } from 'react';

export const AIAgent: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  const dialog = [
    { type: 'user', text: "¿Qué insights tienen de la data del último trimestre?" },
    { type: 'agent', text: "He analizado 4.2M de puntos de datos. Hay una correlación del 87% entre el abandono en la página de precios y el tiempo de carga en mobile. Sugiero una optimización inmediata; el ROI proyectado es de +12% en conversión." },
    { type: 'user', text: "Genera un reporte visual para la junta directiva." },
    { type: 'agent', text: "Procesando narrativa visual... Reporte 'CRUZ_Q3.pdf' generado. Destaca el ahorro de $45K en CAC mediante re-asignación de presupuesto." }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev < dialog.length - 1 ? prev + 1 : prev));
    }, 2500);
    return () => clearInterval(interval);
  }, [dialog.length]);

  return (
    <section className="py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            Tecnología Propietaria
          </div>
          <h2 className="text-5xl md:text-6xl font-display leading-none mb-6">Analítica en<br /><span className="text-gradient">Tiempo Real</span></h2>
          <p className="text-lg text-foreground/60 leading-relaxed">
            No entregamos hojas de cálculo estáticas. Implementamos agentes de IA entrenados con sus datos para proporcionar insights instantáneos y narrativas generativas a demanda.
          </p>
        </div>

        <div className="lg:w-1/2 w-full">
          <div ref={terminalRef} className="glass-panel p-1 rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-foreground/5 rounded-xl border border-foreground/10 overflow-hidden">
              <div className="flex items-center px-4 py-3 border-b border-foreground/10 bg-white/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="mx-auto text-xs font-mono text-foreground/40 font-medium">agent@benjacob:~</div>
              </div>
              <div className="p-6 h-[320px] overflow-hidden font-mono text-sm flex flex-col gap-6">
                {dialog.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`transition-all duration-500 ${idx <= activeStep ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 hidden'}`}
                  >
                    <div className="flex gap-4">
                      <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${msg.type === 'user' ? 'bg-foreground/10 text-foreground' : 'bg-primary/20 text-primary'}`}>
                        {msg.type === 'user' ? 'US' : 'AI'}
                      </div>
                      <div className={`pt-1.5 ${msg.type === 'agent' ? 'text-foreground/80' : 'text-foreground/90 font-medium'}`}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))}
                {activeStep < dialog.length - 1 && (
                  <div className="flex gap-4 items-center animate-pulse">
                    <div className="w-8 h-8 rounded-lg bg-foreground/5" />
                    <div className="w-2 h-4 bg-primary/50" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
