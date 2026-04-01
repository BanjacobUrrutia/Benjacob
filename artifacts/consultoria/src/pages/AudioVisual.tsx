import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageLayout } from '../components/PageLayout';
import { Link } from 'wouter';
import { Play, Clapperboard, Video, LayoutList, Smartphone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const AudioVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      gsap.fromTo('.reel-placeholder',
        { scale: 0.9, opacity: 0, rotationX: 5 },
        { 
          scale: 1, opacity: 1, rotationX: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.reel-container', start: 'top 80%' }
        }
      );

      gsap.fromTo('.service-card',
        { y: 40, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 85%' }
        }
      );

      gsap.fromTo('.format-card',
        { scale: 0.8, opacity: 0 },
        { 
          scale: 1, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'back.out(1.2)',
          scrollTrigger: { trigger: '.formats-grid', start: 'top 80%' }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const services = [
    { title: "Video Corporativo", desc: "Presentaciones ejecutivas e institucionales con calidad de cine.", icon: <Video className="w-8 h-8" /> },
    { title: "Motion Graphics", desc: "Animación 2D y 3D para explicar conceptos complejos.", icon: <LayoutList className="w-8 h-8" /> },
    { title: "Documentales de Marca", desc: "Storytelling profundo que conecta a nivel humano.", icon: <Clapperboard className="w-8 h-8" /> },
    { title: "Contenido Vertical", desc: "Optimizado para TikTok, Reels y Shorts.", icon: <Smartphone className="w-8 h-8" /> }
  ];

  const formats = [
    { name: "Horizontal", ratio: "16:9", aspect: "aspect-[16/9]" },
    { name: "Square", ratio: "1:1", aspect: "aspect-square" },
    { name: "Vertical", ratio: "9:16", aspect: "aspect-[9/16]" },
  ];

  return (
    <PageLayout>
      <div ref={containerRef} className="px-6">
        
        {/* Hero */}
        <section className="max-w-7xl mx-auto pt-24 pb-20 text-center">
          <h1 className="hero-text text-6xl md:text-[12rem] leading-none font-display text-gradient mb-6">AUDIO VISUAL</h1>
          <h2 className="hero-text text-3xl md:text-4xl font-light text-foreground mb-8">Cada frame cuenta una historia.</h2>
        </section>

        {/* Showreel Placeholder */}
        <section className="reel-container max-w-6xl mx-auto py-12">
          <div className="reel-placeholder relative aspect-video w-full rounded-[2rem] overflow-hidden group cursor-pointer shadow-2xl">
            {/* Background gradient simulating a cinematic poster */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-90 transition-transform duration-700 group-hover:scale-105" />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            
            {/* Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/30">
                <Play className="w-10 h-10 md:w-12 md:h-12 text-white ml-2" fill="white" />
              </div>
              <div className="font-display text-2xl md:text-3xl text-white tracking-widest uppercase">
                — Ver Showreel —
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="max-w-7xl mx-auto py-24">
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, idx) => (
              <div key={idx} className="service-card glass-panel p-8 rounded-3xl hover:bg-white/50 transition-colors">
                <div className="mb-6 text-primary">{srv.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="max-w-7xl mx-auto py-32 border-y border-black/5">
          <h3 className="text-4xl font-display text-center mb-20">Proceso Creativo</h3>
          <div className="flex flex-col md:flex-row justify-between relative">
            <div className="hidden md:block absolute top-12 left-10 right-10 h-1 bg-gradient-to-r from-primary via-accent to-primary z-0 opacity-20" />
            
            {['Concepto', 'Guión', 'Rodaje', 'Edición', 'Distribución'].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center group mb-8 md:mb-0">
                <div className="w-24 h-24 rounded-2xl glass-panel bg-white/80 flex items-center justify-center text-4xl font-mono text-gradient font-bold mb-6 group-hover:-translate-y-2 transition-transform shadow-lg">
                  0{idx + 1}
                </div>
                <div className="font-bold text-lg uppercase tracking-wider">{step}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Formats Showcase */}
        <section className="formats-grid max-w-5xl mx-auto py-24">
          <h3 className="text-3xl font-display text-center mb-16">Formatos Adaptativos</h3>
          <div className="flex flex-col md:flex-row items-end justify-center gap-8 md:gap-16">
            {formats.map((fmt, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`format-card glass-panel w-48 ${fmt.aspect} mb-6 rounded-2xl border-2 border-white/60 bg-gradient-to-br from-black/5 to-black/10 flex items-center justify-center hover:border-primary transition-colors`}>
                  <span className="font-mono font-bold opacity-30 text-2xl">{fmt.ratio}</span>
                </div>
                <div className="font-mono text-sm tracking-widest">{fmt.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-5xl mx-auto py-16 text-center">
          <div className="glass-panel rounded-[2rem] p-12 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-black/10">
            <div>
              <div className="text-5xl font-display text-gradient mb-2">200+</div>
              <div className="font-mono text-sm uppercase text-foreground/50">Videos Producidos</div>
            </div>
            <div className="pt-8 md:pt-0">
              <div className="text-5xl font-display text-gradient mb-2">50M+</div>
              <div className="font-mono text-sm uppercase text-foreground/50">Vistas Generadas</div>
            </div>
            <div className="pt-8 md:pt-0">
              <div className="text-5xl font-display text-gradient mb-2">35+</div>
              <div className="font-mono text-sm uppercase text-foreground/50">Marcas Confiando</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto py-32 text-center">
          <div className="glass-panel p-16 rounded-[3rem]">
            <h2 className="text-5xl font-display mb-8">¿Listo para filmar?</h2>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-bold tracking-wide hover:scale-105 transition-transform">
              Solicitar Cotización
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};
