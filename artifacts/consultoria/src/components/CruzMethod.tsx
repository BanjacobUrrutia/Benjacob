import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const CruzMethod: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prismsRef = useRef<Array<HTMLDivElement | null>>([]);

  const steps = [
    { letter: 'C', title: 'Claridad', desc: 'Auditoría profunda de datos para eliminar ruido y revelar la verdad del negocio.' },
    { letter: 'R', title: 'Rentabilidad', desc: 'Identificación de fugas de capital y oportunidades de maximización de ingresos.' },
    { letter: 'U', title: 'Urgencia', desc: 'Priorización de acciones basadas en impacto inmediato vs esfuerzo requerido.' },
    { letter: 'Z', title: 'Zona de Acción', desc: 'Implementación de narrativas visuales y estrategias que ejecutan los hallazgos.' }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      prismsRef.current.forEach((prism, i) => {
        if (!prism) return;
        gsap.fromTo(prism,
          { opacity: 0, scale: 0.8, y: 50 },
          {
            scrollTrigger: {
              trigger: prism,
              start: 'top 85%',
            },
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: 'back.out(1.7)',
            delay: i * 0.15
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 relative z-10 bg-white/30 backdrop-blur-sm border-y border-white/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-display text-gradient mb-6">El Método CRUZ™</h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Nuestro framework propietario deconstruye la complejidad operativa en un plan de crecimiento preciso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              ref={el => prismsRef.current[idx] = el}
              className="relative group"
            >
              <div className="glass-panel p-8 rounded-3xl h-full flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-4 hover:shadow-xl hover:shadow-primary/10">
                <div className="w-24 h-24 mb-8 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-brand-gradient opacity-10 rounded-2xl rotate-45 group-hover:rotate-90 transition-transform duration-700" />
                  <div className="absolute inset-2 bg-white rounded-xl rotate-45 group-hover:rotate-12 transition-transform duration-500 shadow-sm" />
                  <span className="relative z-10 text-4xl font-display text-gradient">{step.letter}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
