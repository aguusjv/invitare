import React from 'react';
import { Crown } from 'lucide-react';

const Navbar: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button onClick={scrollToTop} className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-gold flex items-center justify-center rounded-xl text-white transform transition-transform group-hover:rotate-12 shadow-lg shadow-gold/20">
            <Crown size={18} />
          </div>
          <span className="text-2xl font-bold tracking-tighter serif text-[#292524] italic">Invitare</span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-stone-500">
          <button onClick={scrollToTop} className="hover:text-gold transition-colors">
            Inicio
          </button>
          <a href="#ocasiones" className="hover:text-gold transition-colors">
            Ocasiones
          </a>
          <a href="#ejemplos" className="hover:text-gold transition-colors">
            Ejemplos
          </a>
          <a href="#planes" className="hover:text-gold transition-colors">
            Planes
          </a>
          <a href="#footer" className="text-stone-800 hover:text-gold transition-colors font-black">
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
