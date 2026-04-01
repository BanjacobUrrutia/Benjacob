import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const CasosDeExito: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

  const cases = [
    { client: "Fintech LATAM", metric: "+340%", label: "en engagement", desc: "Rediseño completo del dashboard de inversiones, aumentando el tiempo en app en un 340%." },
    { client: "Retail Global", metric: "12x", label: "ROAS", desc: "Modelo predictivo de inventario cruzado con campañas dinámicas, multiplicando el retorno publicitario." },
    { client: "SaaS Enterprise", metric: "60%", label: "reducción de churn", desc: "Identificación de patrones de abandono mediante analítica y re-onboarding personalizado." }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: 50 },
          {
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.2
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:w-1/2">
          <h2 className="text-5xl md:text-7xl font-display text-gradient mb-6">Casos de Éxito</h2>
          <p className="text-xl text-foreground/60">El impacto real de la intersección entre precisión de datos y narrativa visual.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar">
          {cases.map((c, idx) => (
            <div 
              key={idx} 
              ref={el => cardsRef.current[idx] = el}
              className="glass-panel p-8 rounded-3xl min-w-[300px] md:min-w-[400px] flex-1 snap-center group hover:-translate-y-2 transition-transform duration-500 relative"
            >
              <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl" />
              <div className="mb-8">
                <div className="text-sm font-bold uppercase tracking-widest text-foreground/50 mb-2">{c.client}</div>
                <div className="text-5xl md:text-6xl font-display text-gradient mb-2">{c.metric}</div>
                <div className="text-lg font-medium text-foreground/80">{c.label}</div>
              </div>
              <p className="text-foreground/60 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
