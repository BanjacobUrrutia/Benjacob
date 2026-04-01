import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { LiquidOrbs } from './LiquidOrbs';

const navLinks = [
  { label: 'Producción', href: '/produccion' },
  { label: 'Análisis', href: '/analisis-datos' },
  { label: 'Financiero', href: '/financiero' },
  { label: 'Audio Visual', href: '/audiovisual' },
  { label: 'Portafolio', href: '/portafolio' },
];

export const PageLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden text-foreground selection:bg-primary/20 selection:text-primary">
      <LiquidOrbs />
      
      {/* Top Nav (Glass) */}
      <nav className="fixed top-0 w-full z-50 p-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto glass-panel rounded-2xl px-6 py-3">
          <Link href="/" className="font-display text-2xl tracking-wide font-bold hover:opacity-80 transition-opacity">
            BENJACOB
          </Link>
          
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                  location === link.href ? 'text-primary bg-black/5' : 'text-foreground/60 hover:text-foreground hover:bg-black/5'
                }`}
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
                className={`px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                  location === link.href ? 'text-primary bg-black/5' : 'text-foreground/70 hover:text-foreground hover:bg-black/5'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-32 pb-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/5 relative z-10 bg-background mt-20">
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
