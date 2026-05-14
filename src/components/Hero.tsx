import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Clock, Settings } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-zinc-50 border-b border-zinc-200">
      {/* Precision Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white to-transparent" />
      </div>
      
      {/* Structural Accents */}
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-zinc-100 hidden lg:block" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-100 hidden lg:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-12">
              <span className="w-12 h-[2px] bg-zinc-900" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 uppercase">
                Standardy Serwisowe Premium
              </span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-extrabold text-zinc-900 font-display leading-[0.85] tracking-tighter mb-12">
              SERWIS <br />
              <span className="text-zinc-300">SAMOCH-</span> <br />
              ODOWY.
            </h1>
            
            <div className="max-w-md border-l-2 border-blue-600 pl-10 py-2 mb-16">
              <p className="text-sm text-zinc-500 uppercase tracking-widest leading-loose">
                Nasza pasja to techniczna perfekcja. Łączymy nowoczesną diagnostykę z rzemieślniczą precyzją, dbając o każdy milimetr Twojego pojazdu.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center px-12 py-5 bg-zinc-900 text-white text-[10px] font-bold tracking-[0.3em] uppercase transition-all hover:bg-blue-600"
              >
                Umów Serwis
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-12 py-5 border border-zinc-200 text-zinc-900 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-zinc-100 transition-all"
              >
                Nasza Wiedza
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="hidden lg:block relative"
          >
             <div className="aspect-square bg-zinc-100 border border-zinc-200 overflow-hidden relative group shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=2400&auto=format&fit=crop"
                  alt="Precision component"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-[10px] font-bold tracking-widest uppercase">Specyfikacja techniczna 01</span>
                </div>
             </div>
             {/* Technical Callout */}
             <div className="absolute -bottom-10 -left-10 bg-white border border-zinc-100 p-8 shadow-xl max-w-xs animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-blue-600 mb-2">Technologia 01</h4>
                <p className="text-[10px] leading-relaxed text-zinc-400 uppercase tracking-widest font-medium">Diagnostyka laserowa z dokładnością do 0.01mm.</p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
