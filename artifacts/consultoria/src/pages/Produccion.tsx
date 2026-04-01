import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageLayout } from '../components/PageLayout';
import { Link } from 'wouter';
import { PenTool, Target, Layers, MonitorPlay } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Produccion: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      // Services Cards
      gsap.fromTo('.service-card',
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%' }
        }
      );

      // Timeline Dots
      gsap.fromTo('.timeline-dot',
        { scale: 0, opacity: 0 },
        { 
          scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.timeline-container', start: 'top 75%' }
        }
      );

      gsap.fromTo('.timeline-line',
        { scaleX: 0 },
        { 
          scaleX: 1, duration: 1, ease: 'power3.inOut',
          scrollTrigger: { trigger: '.timeline-container', start: 'top 75%' }
        }
      );

      // Stats Counters
      const stats = document.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target') || '0');
        const suffix = stat.getAttribute('data-suffix') || '';
        gsap.to(stat, {
          innerHTML: target,
          duration: 2,
          snap: { innerHTML: 1 },
          scrollTrigger: { trigger: '.stats-container', start: 'top 85%' },
          onUpdate: function() {
            stat.innerHTML = Math.ceil(Number(this.targets()[0].innerHTML)) + suffix;
          }
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const services = [
    { title: "Estrategia de Marca", desc: "Arquitectura de marca, posicionamiento y narrativa.", icon: <Target className="w-8 h-8" /> },
    { title: "Producción de Campañas", desc: "Campañas integrales desde la concepción hasta el lanzamiento.", icon: <MonitorPlay className="w-8 h-8" /> },
    { title: "Identidad Visual", desc: "Sistemas de diseño cohesivos y memorables.", icon: <Layers className="w-8 h-8" /> },
    { title: "Contenido Digital", desc: "Creación de contenido nativo para todas las plataformas.", icon: <PenTool className="w-8 h-8" /> }
  ];

  const timelineSteps = ["Briefing", "Concepto", "Producción", "Entrega", "Análisis"];

  return (
    <PageLayout>
      <div ref={containerRef} className="px-6">
        
        {/* Hero */}
        <section className="max-w-7xl mx-auto pt-24 pb-32">
          <h1 className="hero-text text-8xl md:text-[12rem] leading-none font-display text-gradient mb-6">PRODUCCIÓN</h1>
          <h2 className="hero-text text-3xl md:text-5xl font-light text-foreground mb-8">Historias que trascienden el formato.</h2>
          <p className="hero-text text-xl text-foreground/60 max-w-2xl leading-relaxed">
            La gran producción transforma marcas comunes en referentes culturales. Combinamos estrategia profunda con ejecución visual impecable para crear narrativas que resuenan y resultados que perduran.
          </p>
        </section>

        {/* What We Do */}
        <section className="max-w-7xl mx-auto py-24">
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((srv, idx) => (
              <div key={idx} className="service-card glass-panel p-10 rounded-3xl group hover:-translate-y-2 transition-transform duration-500">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {srv.icon}
                </div>
                <h3 className="text-3xl font-display tracking-wide mb-4">{srv.title}</h3>
                <p className="text-foreground/60 text-lg">{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Timeline */}
        <section className="timeline-container max-w-7xl mx-auto py-32 overflow-hidden">
          <h3 className="text-5xl font-display text-center mb-24">El Proceso</h3>
          <div className="relative">
            {/* Background Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-black/5 -translate-y-1/2" />
            {/* Animated Line */}
            <div className="timeline-line absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-[#007AFF] via-[#FF2D55] to-[#FF9500] origin-left -translate-y-1/2" />
            
            <div className="relative z-10 flex justify-between">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <div className="timeline-dot w-6 h-6 rounded-full bg-background border-4 border-primary shadow-[0_0_15px_rgba(0,122,255,0.5)] mb-6 transition-transform duration-300 group-hover:scale-150" />
                  <span className="font-mono text-sm tracking-widest uppercase text-foreground/60 group-hover:text-foreground transition-colors">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-container max-w-7xl mx-auto py-24 border-y border-black/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="stat-number text-7xl font-display text-gradient mb-2" data-target="80" data-suffix="+">0+</div>
              <div className="font-mono text-sm uppercase tracking-widest text-foreground/50">Campañas</div>
            </div>
            <div>
              <div className="stat-number text-7xl font-display text-gradient mb-2" data-target="40" data-suffix="+">0+</div>
              <div className="font-mono text-sm uppercase tracking-widest text-foreground/50">Marcas</div>
            </div>
            <div>
              <div className="stat-number text-7xl font-display text-gradient mb-2" data-target="6" data-suffix="M+">0M+</div>
              <div className="font-mono text-sm uppercase tracking-widest text-foreground/50">Alcance Orgánico</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto py-32 text-center">
          <div className="glass-panel p-16 rounded-[3rem]">
            <h2 className="text-5xl font-display mb-8">¿Tienes un proyecto en mente?</h2>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-bold tracking-wide hover:scale-105 transition-transform">
              Contactar Ahora
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};
