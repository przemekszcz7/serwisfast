/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <section id="about" className="py-40 bg-zinc-50 overflow-hidden relative border-y border-zinc-200">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-10">
                <span className="w-12 h-[2px] bg-zinc-900" />
                <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 uppercase">Standardy Jakości</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-bold mb-24 font-display tracking-tight leading-[0.85]">DLACZEGO <br /><span className="text-blue-600">SERWIS FAST?</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-24 relative">
                <div className="absolute top-0 right-0 w-[1px] h-full bg-zinc-200 hidden md:block" />
                <div className="absolute top-0 left-1/3 w-[1px] h-full bg-zinc-200 hidden md:block" />
                <div className="absolute top-0 left-2/3 w-[1px] h-full bg-zinc-200 hidden md:block" />
                
                <div className="group relative z-10">
                  <div className="text-[10px] font-bold text-zinc-300 mb-12 tracking-widest uppercase">01 / Doświadczenie</div>
                  <h4 className="text-xs font-bold mb-6 uppercase tracking-[0.3em] text-zinc-900">15 Lat Precyzji</h4>
                  <p className="text-zinc-400 text-[10px] leading-loose uppercase tracking-widest font-medium">
                    Dekada i pół rygorystycznej pracy nad najwyższymi standardami usług automotive.
                  </p>
                </div>
                <div className="group relative z-10">
                  <div className="text-[10px] font-bold text-zinc-300 mb-12 tracking-widest uppercase">02 / Innowacja</div>
                  <h4 className="text-xs font-bold mb-6 uppercase tracking-[0.3em] text-zinc-900">Nowy Park Maszyn.</h4>
                  <p className="text-zinc-400 text-[10px] leading-loose uppercase tracking-widest font-medium">
                    Laserowa komputeryzacja procesów naprawczych gwarantująca fabryczne parametry.
                  </p>
                </div>
                <div className="group relative z-10">
                  <div className="text-[10px] font-bold text-zinc-300 mb-12 tracking-widest uppercase">03 / Pasja</div>
                  <h4 className="text-xs font-bold mb-6 uppercase tracking-[0.3em] text-zinc-900">Kultura Detalu</h4>
                  <p className="text-zinc-400 text-[10px] leading-loose uppercase tracking-widest font-medium">
                    Każdy element Twojego pojazdu traktujemy z inżynieryjnym szacunkiem.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

