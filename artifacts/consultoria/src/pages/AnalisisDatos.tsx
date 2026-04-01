import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageLayout } from '../components/PageLayout';
import { Link } from 'wouter';
import { BarChart3, Database, PieChart, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const AnalisisDatos: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      gsap.fromTo('.service-card',
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%' }
        }
      );

      // Bar Chart Animation
      gsap.fromTo('.chart-bar',
        { scaleY: 0 },
        { 
          scaleY: 1, duration: 1.5, stagger: 0.1, ease: 'elastic.out(1, 0.3)', transformOrigin: 'bottom',
          scrollTrigger: { trigger: '.chart-container', start: 'top 75%' }
        }
      );

      gsap.fromTo('.tech-tag',
        { scale: 0.8, opacity: 0 },
        { 
          scale: 1, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'back.out(2)',
          scrollTrigger: { trigger: '.tech-stack', start: 'top 85%' }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const services = [
    { title: "Análisis Descriptivo", desc: "Entender qué está pasando en tiempo real.", icon: <BarChart3 className="w-6 h-6" /> },
    { title: "Business Intelligence", desc: "Integración de silos de datos empresariales.", icon: <Database className="w-6 h-6" /> },
    { title: "Dashboards", desc: "Visualización intuitiva e interactiva.", icon: <PieChart className="w-6 h-6" /> },
    { title: "Forecasting", desc: "Modelos predictivos y análisis de tendencias.", icon: <Activity className="w-6 h-6" /> }
  ];

  return (
    <PageLayout>
      <div ref={containerRef} className="px-6">
        
        {/* Hero */}
        <section className="max-w-7xl mx-auto pt-24 pb-32">
          <h1 className="hero-text text-7xl md:text-[10rem] leading-none font-display text-gradient mb-6">ANÁLISIS DE DATOS</h1>
          <h2 className="hero-text text-3xl md:text-5xl font-mono text-foreground mb-8">&gt; Convierte ruido en señal. Señal en acción.</h2>
          <p className="hero-text text-xl text-foreground/60 max-w-2xl leading-relaxed">
            En un mundo inundado de información, la claridad es el activo más valioso. Estructuramos, analizamos y visualizamos sus datos para descubrir oportunidades ocultas.
          </p>
        </section>

        {/* Services */}
        <section className="max-w-7xl mx-auto py-24">
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, idx) => (
              <div key={idx} className="service-card glass-panel p-8 rounded-2xl group hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-foreground/5 text-foreground flex items-center justify-center mb-6">
                  {srv.icon}
                </div>
                <h3 className="text-xl font-mono font-bold mb-3">{srv.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Data Mockup */}
        <section className="chart-container max-w-6xl mx-auto py-24">
          <div className="glass-panel p-8 md:p-16 rounded-[2rem] border border-white/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
              <div className="w-64 h-64 bg-primary rounded-full blur-[100px]" />
            </div>
            <div className="flex justify-between items-end mb-12 relative z-10">
              <div>
                <div className="text-sm font-mono text-foreground/50 mb-2">REVENUE GROWTH (YTD)</div>
                <div className="text-5xl font-display tracking-wider text-foreground">+$2.4M <span className="text-green-500 text-2xl">▲ 14.5%</span></div>
              </div>
            </div>
            
            <div className="flex items-end gap-2 md:gap-4 h-64 md:h-96 mt-12 border-b border-black/10 pb-4 relative z-10">
              {[40, 65, 45, 80, 55, 90, 70, 100, 85, 110, 95, 120].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group">
                  <div 
                    className="chart-bar w-full rounded-t-sm md:rounded-t-md transition-colors duration-300 group-hover:bg-primary"
                    style={{ 
                      height: `${height}%`, 
                      background: `linear-gradient(0deg, rgba(0,122,255,0.1) 0%, rgba(94,92,230,${height/150}) 100%)` 
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="max-w-7xl mx-auto py-24">
          <h3 className="text-4xl font-display text-center mb-16">MÉTODO CRUZ™ APLICADO</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['C - Claridad en métricas clave', 'R - Rentabilidad por canal', 'U - Urgencia de tendencias', 'Z - Zona de expansión predictiva'].map((step, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl text-center">
                <div className="text-4xl font-display text-gradient mb-4">{step.charAt(0)}</div>
                <div className="font-mono text-sm">{step.substring(4)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="tech-stack max-w-5xl mx-auto py-24 text-center">
          <div className="text-sm font-mono text-foreground/40 uppercase tracking-widest mb-12">Stack Tecnológico</div>
          <div className="flex flex-wrap justify-center gap-4">
            {['Python', 'SQL', 'Tableau', 'Power BI', 'R', 'Snowflake', 'BigQuery', 'dbt', 'Looker'].map((tech, idx) => (
              <div key={idx} className="tech-tag glass-panel px-6 py-3 rounded-full font-mono text-sm font-bold shadow-sm">
                {tech}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto py-32 text-center">
          <div className="glass-panel p-16 rounded-[3rem] bg-brand-gradient/5">
            <h2 className="text-5xl font-display mb-8">¿Listo para democratizar tus datos?</h2>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-bold tracking-wide hover:scale-105 transition-transform">
              Agendar Auditoría
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};
