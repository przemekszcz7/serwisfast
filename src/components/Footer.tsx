import React from 'react';
import { Wrench, Facebook, Instagram, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-100 py-32 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 text-zinc-900 mb-10">
              <Wrench className="w-4 h-4 text-blue-600" />
              <span className="font-bold text-[10px] tracking-[0.4em] uppercase font-display">
                Serwis <span className="text-blue-600">Fast</span>
              </span>
            </div>
            <p className="text-[10px] leading-loose uppercase tracking-widest font-medium mb-12 max-w-xs opacity-70">
              Inżynieria serwisowa najwyższego stopnia. Standardy fabryczne, precyzja skandynawska.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-zinc-300 hover:text-blue-600 transition-all scale-125">
                <Facebook size={12} strokeWidth={1.5} />
              </a>
              <a href="#" className="text-zinc-300 hover:text-blue-600 transition-all scale-125">
                <Instagram size={12} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-zinc-900 text-[10px] font-bold tracking-[0.4em] uppercase mb-10">Nawigacja</h4>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.25em]">
              <li><a href="#home" className="hover:text-blue-600 transition-colors">Start</a></li>
              <li><a href="#services" className="hover:text-blue-600 transition-colors">Usługi</a></li>
              <li><a href="#about" className="hover:text-blue-600 transition-colors">Standardy</a></li>
              <li><a href="#contact" className="hover:text-blue-600 transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 text-[10px] font-bold tracking-[0.4em] uppercase mb-10">Usługi</h4>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.25em] opacity-60">
              <li>Wulkanizacja</li>
              <li>Mechanika Precyzyjna</li>
              <li>Diagnostyka OBD</li>
              <li>Serwis Flotowy</li>
              <li>Klimatyzacja</li>
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 text-[10px] font-bold tracking-[0.4em] uppercase mb-10">Kontakt</h4>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.25em]">
              <li className="flex items-center gap-3">
                <span className="w-4 h-[1px] bg-zinc-200" />
                <span className="text-zinc-900">+48 600 000 000</span>
              </li>
              <li className="text-[10px] leading-loose opacity-60 italic font-normal normal-case">
                Certyfikowany serwis oponiarski ISO 9001. <br /> Pełna dokumentacja każdej naprawy.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-zinc-100 flex flex-col md:flex-row justify-center items-center gap-10 text-[9px] font-bold tracking-[0.5em] uppercase text-zinc-300">
          <p>© 2026 Wulkanizacja i Serwis Fast.</p>
        </div>
      </div>
    </footer>
  );
}
