import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo(headlineRef.current, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
      )
      .fromTo(subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        "-=0.6"
      )
      .fromTo(ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        "-=0.6"
      );

      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        y: 150,
        opacity: 0.5
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 pb-10 px-6 z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 
          ref={headlineRef}
          className="text-7xl md:text-9xl lg:text-[12rem] leading-none font-display tracking-tight text-gradient mb-6"
        >
          BENJACOB
        </h1>
        <p 
          ref={subRef}
          className="text-xl md:text-2xl text-foreground/70 font-medium mb-12 tracking-wide"
        >
          Ciencia de Datos & Narrativa Visual
        </p>
        <div ref={ctaRef}>
          <button className="glass-panel px-8 py-4 rounded-full text-foreground font-medium text-lg hover:scale-105 transition-transform duration-300 relative group overflow-hidden">
            <span className="relative z-10">Descubre el Método CRUZ™</span>
            <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};
