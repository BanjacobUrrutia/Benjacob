import React, { useState } from 'react';
import { Link } from 'wouter';
import { LiquidOrbs } from '../components/LiquidOrbs';
import { EnergyRibbon } from '../components/EnergyRibbon';
import { HeroSection } from '../components/HeroSection';
import { Manifesto } from '../components/Manifesto';
import { ServicesSection } from '../components/ServiceCard';
import { CruzMethod } from '../components/CruzMethod';
import { RoiCalculator } from '../components/RoiCalculator';
import { CasosDeExito } from '../components/CasosDeExito';
import { AIAgent } from '../components/AIAgent';

const navLinks = [
  { label: 'Producción', href: '/produccion' },
  { label: 'Análisis', href: '/analisis-datos' },
  { label: 'Financiero', href: '/financiero' },
  { label: 'Audio Visual', href: '/audiovisual' },
  { label: 'Portafolio', href: '/portafolio' },
];

export const Home: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden text-foreground selection:bg-primary/20 selection:text-primary">
      <LiquidOrbs />
      <EnergyRibbon />
      
      {/* Top Nav (Glass) */}
      <nav className="fixed top-0 w-full z-50 p-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto glass-panel rounded-2xl px-6 py-3">
          <Link href="/" className="font-display text-2xl tracking-wide font-bold hover:opacity-80 transition-opacity">BENJACOB</Link>
          
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider text-foreground/60 hover:text-foreground hover:bg-black/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-menu"
          >
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel rounded-2xl p-4 pointer-events-auto flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider text-foreground/70 hover:text-foreground hover:bg-black/5 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10">
        <HeroSection />
        <Manifesto />
        <ServicesSection />
        <CruzMethod />
        <RoiCalculator />
        <CasosDeExito />
        <AIAgent />
        
        {/* Final CTA */}
        <section className="py-32 px-6 relative z-10 flex flex-col items-center justify-center border-t border-white/50 bg-white/20 backdrop-blur-md">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-6xl md:text-8xl font-display text-gradient mb-8">¿Listo para transformar tus datos en resultados?</h2>
            <div className="glass-panel p-2 rounded-full inline-flex max-w-md w-full shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-gradient opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
              <input 
                type="email" 
                placeholder="tu@email.com" 
                className="relative z-10 bg-transparent border-none outline-none px-6 py-4 flex-1 text-foreground placeholder:text-foreground/40 font-medium"
              />
              <button className="relative z-10 bg-foreground text-background px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                Iniciar
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/5 relative z-10 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-xl text-gradient font-bold">BENJACOB</div>
          <div className="text-sm font-mono text-foreground/40">© {new Date().getFullYear()} Benjacob Consulting. Todos los derechos reservados.</div>
          <div className="flex gap-4 text-sm font-bold text-foreground/60 uppercase tracking-widest">
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
