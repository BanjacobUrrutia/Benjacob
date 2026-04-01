import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageLayout } from '../components/PageLayout';
import { Link } from 'wouter';
import { LineChart, DollarSign, ArrowDownRight, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Financiero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      gsap.fromTo('.card-anim',
        { y: 40, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 85%' }
        }
      );

      gsap.fromTo('.dash-widget',
        { scale: 0.95, opacity: 0 },
        { 
          scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.dashboard-mockup', start: 'top 75%' }
        }
      );
      
      // Animate SVG path
      gsap.fromTo('.sparkline-path',
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        { 
          strokeDashoffset: 0, duration: 2, ease: 'power2.inOut',
          scrollTrigger: { trigger: '.dashboard-mockup', start: 'top 75%' }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const services = [
    { title: "Modelado Financiero", desc: "Proyecciones a 3-5 años con múltiples escenarios de estrés.", icon: <LineChart /> },
    { title: "Análisis de ROI", desc: "Atribución exacta de retorno por iniciativa e inversión.", icon: <TrendingUp /> },
    { title: "Optimización de Costos", desc: "Identificación de ineficiencias sin sacrificar calidad operativa.", icon: <ArrowDownRight /> },
    { title: "Reportes Ejecutivos", desc: "P&L y Cashflow presentados para decisiones rápidas de board.", icon: <DollarSign /> }
  ];

  const industries = ["Retail", "SaaS", "Manufactura", "Servicios", "E-commerce", "Fintech", "Real Estate"];

  return (
    <PageLayout>
      <div ref={containerRef} className="px-6">
        
        {/* Hero */}
        <section className="max-w-7xl mx-auto pt-24 pb-32">
          <h1 className="hero-text text-7xl md:text-[11rem] leading-none font-display text-gradient mb-6">FINANCIERO</h1>
          <h2 className="hero-text text-3xl md:text-5xl font-light text-foreground mb-8">Rentabilidad con precisión científica.</h2>
          <p className="hero-text text-xl text-foreground/60 max-w-2xl leading-relaxed">
            Las finanzas corporativas no tienen que ser oscuras ni aburridas. Diseñamos modelos financieros que actúan como brújulas, asegurando que cada dólar invertido multiplique su impacto.
          </p>
        </section>

        {/* Core Services */}
        <section className="max-w-7xl mx-auto py-24">
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((srv, idx) => (
              <div key={idx} className="card-anim glass-panel p-10 rounded-3xl flex flex-col md:flex-row gap-8 items-start hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary">
                  {srv.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* KPI Dashboard Mockup */}
        <section className="dashboard-mockup max-w-7xl mx-auto py-24">
          <div className="glass-panel p-6 md:p-10 rounded-[2.5rem] bg-white/30 border-white/60">
            <div className="flex items-center justify-between mb-8">
              <div className="font-mono font-bold text-lg">EXECUTIVE SUMMARY</div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Widget 1 */}
              <div className="dash-widget glass-panel p-6 rounded-2xl md:col-span-2 relative overflow-hidden">
                <div className="font-mono text-xs text-foreground/50 mb-4">NET MARGIN TRAJECTORY</div>
                <div className="text-4xl font-display mb-8">32.4%</div>
                <div className="h-32 w-full mt-auto">
                  <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                    <path 
                      className="sparkline-path"
                      d="M0 80 Q 50 20, 100 60 T 200 40 T 300 70 T 400 10" 
                      fill="none" 
                      stroke="url(#grad)" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                    />
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#007AFF" />
                        <stop offset="100%" stopColor="#FF2D55" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Widget 2 */}
              <div className="dash-widget glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative">
                <div className="font-mono text-xs text-foreground/50 mb-6 absolute top-6 left-6">OPEX RATIO</div>
                <div className="w-32 h-32 rounded-full mt-6 relative flex items-center justify-center shadow-inner" style={{ background: 'conic-gradient(#007AFF 0% 65%, #f0f0f0 65% 100%)' }}>
                  <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center shadow-lg">
                    <span className="font-display text-3xl text-foreground">65%</span>
                  </div>
                </div>
              </div>

              {/* Widget 3 */}
              <div className="dash-widget glass-panel p-6 rounded-2xl">
                <div className="font-mono text-xs text-foreground/50 mb-2">QUARTERLY ROI</div>
                <div className="text-3xl font-bold text-green-500 mb-4">4.2x</div>
                <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[80%] rounded-full"></div>
                </div>
              </div>

              {/* Widget 4 */}
              <div className="dash-widget glass-panel p-6 rounded-2xl">
                <div className="font-mono text-xs text-foreground/50 mb-2">CASH RUNWAY</div>
                <div className="text-3xl font-bold mb-4">18 <span className="text-base font-normal text-foreground/50">meses</span></div>
                <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[60%] rounded-full"></div>
                </div>
              </div>

              {/* Widget 5 */}
              <div className="dash-widget glass-panel p-6 rounded-2xl">
                <div className="font-mono text-xs text-foreground/50 mb-2">CUSTOMER CAC</div>
                <div className="text-3xl font-bold text-primary mb-4">$240</div>
                <div className="text-sm font-mono text-green-500">-12% vs Prev Q</div>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Framework */}
        <section className="max-w-5xl mx-auto py-24 text-center">
          <h3 className="text-4xl font-display mb-16">NUESTRO MARCO DE TRABAJO</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2 z-0" />
            
            {['Diagnóstico', 'Modelado', 'Implementación'].map((step, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl z-10 w-full md:w-64 bg-background/80 backdrop-blur-xl">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-display text-2xl mx-auto mb-4">
                  {idx + 1}
                </div>
                <div className="font-bold text-lg">{step}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Industries */}
        <section className="max-w-6xl mx-auto py-24 text-center border-t border-black/5">
          <div className="text-sm font-mono text-foreground/40 uppercase tracking-widest mb-12">Sectores de Especialidad</div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((ind, idx) => (
              <div key={idx} className="glass-panel px-6 py-2 rounded-full font-mono text-sm hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                {ind}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto py-32 text-center">
          <div className="glass-panel p-16 rounded-[3rem]">
            <h2 className="text-5xl font-display mb-8">¿Buscando optimizar su P&L?</h2>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-white font-bold tracking-wide hover:shadow-[0_0_20px_rgba(0,122,255,0.4)] transition-all">
              Agendar Sesión Estratégica
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};
