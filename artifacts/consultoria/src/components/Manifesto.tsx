import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Manifesto: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        {
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out'
        }
      );

      const stats = gsap.utils.toArray('.stat-item');
      gsap.fromTo(stats,
        { opacity: 0, y: 20 },
        {
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out'
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 relative z-10 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 
          ref={textRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-20 tracking-tight"
        >
          Los datos no mienten,<br />
          <span className="text-foreground/40">pero tampoco hablan solos.</span>
        </h2>

        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-4xl mx-auto">
          <div className="stat-item flex flex-col items-center">
            <span className="text-5xl md:text-6xl font-mono font-medium text-gradient mb-2">150+</span>
            <span className="text-sm uppercase tracking-widest text-foreground/60 font-bold">Proyectos</span>
          </div>
          <div className="stat-item flex flex-col items-center">
            <span className="text-5xl md:text-6xl font-mono font-medium text-gradient mb-2">98%</span>
            <span className="text-sm uppercase tracking-widest text-foreground/60 font-bold">Retención</span>
          </div>
          <div className="stat-item flex flex-col items-center">
            <span className="text-5xl md:text-6xl font-mono font-medium text-gradient mb-2">$4.2M</span>
            <span className="text-sm uppercase tracking-widest text-foreground/60 font-bold">ROI Generado</span>
          </div>
        </div>
      </div>
    </section>
  );
};
