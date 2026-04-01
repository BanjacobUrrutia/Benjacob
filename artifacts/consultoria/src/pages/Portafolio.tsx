import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageLayout } from '../components/PageLayout';
import { Link } from 'wouter';

gsap.registerPlugin(ScrollTrigger);

type Category = 'Todos' | 'Datos' | 'Producción' | 'Audiovisual' | 'Financiero';

const cases = [
  {
    id: 1,
    client: "RetailCo Global",
    category: "Datos" as Category,
    challenge: "Optimización de inventario en más de 200 tiendas físicas utilizando modelado predictivo.",
    metrics: ["+340% ROI", "15% Menos merma", "$2.4M Ahorro"],
    height: "h-96"
  },
  {
    id: 2,
    client: "FinTech Startup X",
    category: "Financiero" as Category,
    challenge: "Reestructuración del P&L y modelado financiero para ronda de inversión Serie B.",
    metrics: ["$15M Levantados", "60% Reducción CAC"],
    height: "h-80"
  },
  {
    id: 3,
    client: "Marca Deportiva",
    category: "Producción" as Category,
    challenge: "Campaña de verano 360 integrada, desde concepto hasta distribución en 5 países.",
    metrics: ["12x ROAS", "4.5M Impresiones"],
    height: "h-[28rem]"
  },
  {
    id: 4,
    client: "App de Delivery",
    category: "Audiovisual" as Category,
    challenge: "Producción de comerciales de TV y assets digitales para lanzamiento en nueva ciudad.",
    metrics: ["+180% Conversiones", "No.1 App Store"],
    height: "h-80"
  },
  {
    id: 5,
    client: "SaaS B2B",
    category: "Datos" as Category,
    challenge: "Implementación de BI Dashboards para equipo de ventas directas.",
    metrics: ["-40% Churn rate", "+25% LTV"],
    height: "h-[26rem]"
  },
  {
    id: 6,
    client: "Hotel Boutique",
    category: "Producción" as Category,
    challenge: "Rebranding visual completo y estrategia de contenido social.",
    metrics: ["98% Ocupación", "3x Engagement"],
    height: "h-96"
  }
];

export const Portafolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('Todos');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredCases = activeTab === 'Todos' 
    ? cases 
    : cases.filter(c => c.category === activeTab);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Re-animate grid when filter changes
  useEffect(() => {
    gsap.fromTo('.case-card',
      { scale: 0.95, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.2)' }
    );
  }, [activeTab]);

  const categories: Category[] = ['Todos', 'Datos', 'Producción', 'Audiovisual', 'Financiero'];

  return (
    <PageLayout>
      <div ref={containerRef} className="px-6 min-h-screen">
        
        {/* Hero */}
        <section className="max-w-7xl mx-auto pt-24 pb-16 text-center">
          <h1 className="hero-text text-6xl md:text-[10rem] leading-none font-display text-gradient mb-6">PORTAFOLIO</h1>
          <h2 className="hero-text text-2xl md:text-4xl font-light text-foreground">Resultados reales. Historias reales.</h2>
        </section>

        {/* Filter Tabs */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full font-mono text-sm transition-all duration-300 border ${
                  activeTab === cat 
                    ? 'bg-foreground text-background border-foreground shadow-lg' 
                    : 'glass-panel text-foreground/60 hover:text-foreground border-transparent hover:border-black/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Case Studies Masonry-ish Grid */}
        <section className="max-w-7xl mx-auto py-12">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredCases.map(item => (
              <div 
                key={item.id} 
                className={`case-card break-inside-avoid glass-panel ${item.height} rounded-3xl p-8 relative group overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500`}
              >
                {/* Hover gradient border effect */}
                <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-0" />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-black/5 text-foreground/70 uppercase tracking-widest border border-black/5">
                      {item.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-display tracking-wide mb-4">{item.client}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-auto">
                    {item.challenge}
                  </p>
                  
                  <div className="mt-8 pt-6 border-t border-black/10">
                    <div className="flex flex-wrap gap-4">
                      {item.metrics.map((metric, i) => (
                        <div key={i}>
                          <div className="font-display text-2xl md:text-3xl text-gradient">{metric.split(' ')[0]}</div>
                          <div className="text-xs font-mono text-foreground/50 uppercase">{metric.split(' ').slice(1).join(' ')}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-5xl mx-auto py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-10 rounded-3xl relative">
              <div className="absolute -top-6 -left-2 text-8xl font-display text-gradient opacity-40">"</div>
              <p className="relative z-10 text-lg md:text-xl font-light leading-relaxed mb-8 italic">
                El nivel de claridad que aportaron a nuestra estrategia de datos transformó por completo cómo tomamos decisiones en el board.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
                <div>
                  <div className="font-bold">Sarah Jenkins</div>
                  <div className="text-sm font-mono text-foreground/50">CFO, TechFlow</div>
                </div>
              </div>
            </div>
            
            <div className="glass-panel p-10 rounded-3xl relative mt-12 md:mt-0">
              <div className="absolute -top-6 -left-2 text-8xl font-display text-gradient opacity-40">"</div>
              <p className="relative z-10 text-lg md:text-xl font-light leading-relaxed mb-8 italic">
                Su equipo de producción no solo entregó videos hermosos, entregaron una narrativa que triplicó nuestra tasa de conversión.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
                <div>
                  <div className="font-bold">David Chen</div>
                  <div className="text-sm font-mono text-foreground/50">CMO, Aurora Lifestyle</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto pb-32 text-center">
          <div className="glass-panel p-16 rounded-[3rem] bg-white/40">
            <h2 className="text-5xl md:text-6xl font-display mb-8">¿Tu empresa podría ser el próximo caso de éxito?</h2>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-bold tracking-wide hover:scale-105 transition-transform">
              Comenzar Conversación
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};
