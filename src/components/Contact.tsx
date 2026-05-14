import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-10">
            <span className="w-12 h-[2px] bg-blue-600" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-blue-600 uppercase">Kontakt</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-zinc-900 font-display tracking-tighter mb-20">NAWIĄŻ <br /> <span className="text-zinc-200 text-5xl md:text-7xl">POŁĄCZENIE.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
            <div className="space-y-6">
              <span className="inline-block w-8 h-[1px] bg-zinc-300" />
              <h4 className="text-[10px] font-extrabold tracking-[0.4em] text-zinc-400 uppercase">Infolinia</h4>
              <a href="tel:+48600000000" className="text-2xl font-bold text-zinc-900 hover:text-blue-600 transition-colors block font-display tracking-tight">
                600 000 000
              </a>
              <p className="text-zinc-400 text-[10px] uppercase tracking-widest font-medium opacity-60 italic">Centrala czynna 24/7</p>
            </div>
            
            <div className="space-y-6">
              <span className="inline-block w-8 h-[1px] bg-zinc-300" />
              <h4 className="text-[10px] font-extrabold tracking-[0.4em] text-zinc-400 uppercase">Lokalizacja</h4>
              <p className="text-lg font-bold text-zinc-900 leading-tight uppercase font-display tracking-tight">ul. Serwisowa 15 <br /> 00-001 Warszawa</p>
              <p className="text-zinc-400 text-[10px] uppercase tracking-widest font-medium opacity-60">Szybki dojazd z centrum</p>
            </div>

            <div className="space-y-6 lg:border-l lg:border-zinc-100 lg:pl-16">
              <span className="inline-block w-8 h-[1px] bg-zinc-300" />
              <h4 className="text-[10px] font-extrabold tracking-[0.4em] text-zinc-400 uppercase">Dostępność</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase">
                  <span className="text-zinc-400">PN — PT</span>
                  <span className="text-zinc-900">08:00 — 18:00</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase">
                  <span className="text-zinc-400">SOBOTA</span>
                  <span className="text-zinc-900">09:00 — 14:00</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
