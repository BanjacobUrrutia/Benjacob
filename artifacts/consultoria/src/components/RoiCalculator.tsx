import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const RoiCalculator: React.FC = () => {
  const [budget, setBudget] = useState<number>(5000);
  const [industry, setIndustry] = useState<number>(2.5); // multiplier
  const [size, setSize] = useState<number>(1.2); // multiplier
  const containerRef = useRef<HTMLDivElement>(null);

  const calculateROI = () => {
    return Math.floor(budget * industry * size);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(containerRef.current,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out'
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-5xl md:text-7xl font-display text-gradient mb-4">Calculadora de ROI</h2>
          <p className="text-xl text-foreground/60">Proyecta el impacto de una estrategia impulsada por datos.</p>
        </div>

        <div ref={containerRef} className="glass-panel p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gradient opacity-5 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold uppercase tracking-wider text-foreground/70">Presupuesto Mensual</label>
                  <span className="font-mono font-medium">${budget.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="50000" 
                  step="1000"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-wider text-foreground/70 block">Industria</label>
                <select 
                  value={industry}
                  onChange={(e) => setIndustry(Number(e.target.value))}
                  className="w-full bg-white/50 border border-foreground/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                >
                  <option value={2.5}>Tecnología / SaaS</option>
                  <option value={1.8}>E-commerce</option>
                  <option value={2.0}>Finanzas / Seguros</option>
                  <option value={1.5}>Salud / Bienestar</option>
                  <option value={1.2}>Educación</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-wider text-foreground/70 block">Tamaño de Empresa</label>
                <div className="flex gap-2">
                  {[
                    { label: 'Startup', val: 1.5 },
                    { label: 'PyME', val: 1.2 },
                    { label: 'Enterprise', val: 1.0 }
                  ].map((s) => (
                    <button
                      key={s.label}
                      onClick={() => setSize(s.val)}
                      className={`flex-1 py-3 px-2 rounded-xl text-sm font-medium transition-all ${size === s.val ? 'bg-foreground text-background shadow-lg' : 'bg-white/50 border border-foreground/10 hover:bg-white/80'}`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-8 bg-foreground/5 rounded-3xl border border-foreground/10 h-full min-h-[300px]">
              <span className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-4">Retorno Proyectado (Anual)</span>
              <div className="text-6xl md:text-7xl font-mono font-medium text-gradient mb-6">
                ${calculateROI().toLocaleString()}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-600 rounded-full text-sm font-bold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                +{Math.round((calculateROI() / (budget * 12)) * 100)}% ROI
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
