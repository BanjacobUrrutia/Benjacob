import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ServiceCard: React.FC<{
  title: string;
  description: string;
  index: number;
}> = ({ title, description, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: index * 0.15
        }
      );
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  return (
    <div 
      ref={cardRef}
      className="glass-panel p-8 rounded-3xl relative group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5"
    >
      <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl" />
      <div className="absolute -inset-px bg-brand-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-[calc(1.5rem+1px)] -z-10" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center mb-6 text-xl font-mono font-bold text-foreground/40 group-hover:text-primary transition-colors">
          0{index + 1}
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-foreground/60 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Análisis de Datos",
      description: "Transformación de datos brutos en narrativas de negocio accionables y estrategias precisas."
    },
    {
      title: "Video & Contenido",
      description: "Producción de narrativa visual de alto impacto que convierte audiencias en clientes leales."
    },
    {
      title: "Marketing Digital",
      description: "Estrategias de crecimiento basadas en datos con métricas de performance en tiempo real."
    },
    {
      title: "Consultoría CRUZ™",
      description: "Nuestro método propietario: Claridad, Rentabilidad, Urgencia y Zona de acción."
    }
  ];

  return (
    <section className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-display text-gradient mb-6">Nuestros Servicios</h2>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Soluciones integrales que combinan el rigor analítico con una estética impecable para maximizar su ROI.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} index={idx} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
};
