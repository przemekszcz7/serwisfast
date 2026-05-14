import React from 'react';
import { motion } from 'motion/react';
import { Disc as Tire, Wrench, Gauge, Car, Zap, Droplets } from 'lucide-react';

const services = [
  {
    title: 'Wulkanizacja',
    desc: 'Wymiana, wyważanie i naprawa opon. Przechowalnia kół.',
    icon: Tire,
    color: 'bg-blue-500',
  },
  {
    title: 'Mechanika',
    desc: 'Naprawy zawieszenia, układów hamulcowych i wydechowych.',
    icon: Wrench,
    color: 'bg-indigo-500',
  },
  {
    title: 'Diagnostyka',
    desc: 'Komputerowe sprawdzanie błędów i elektroniki samochodowej.',
    icon: Gauge,
    color: 'bg-sky-500',
  },
  {
    title: 'Serwis Olejowy',
    desc: 'Wymiana oleju, filtrów i płynów eksploatacyjnych.',
    icon: Droplets,
    color: 'bg-blue-400',
  },
  {
    title: 'Geometria Kół',
    desc: 'Precyzyjne ustawianie zbieżności kół i kątów pochylenia.',
    icon: Car,
    color: 'bg-indigo-400',
  },
  {
    title: 'Elektryka',
    desc: 'Naprawa alternatorów, rozruszników i instalacji.',
    icon: Zap,
    color: 'bg-blue-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32 border-b border-zinc-100 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-blue-600" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-blue-600 uppercase">Kompendium Usług</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-zinc-900 font-display tracking-tight leading-[0.9]">Ekspercka Obsługa <br /> <span className="text-zinc-200">Techniczna</span></h2>
          </motion.div>
          <div className="max-w-xs space-y-6">
            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em] leading-loose">
              Wdrażamy procesy serwisowe oparte na standardach fabrycznych producentów premium.
            </p>
            <div className="h-[1px] w-12 bg-zinc-200" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-100">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-16 border-zinc-100 border-r border-b hover:bg-zinc-50 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="text-zinc-900 group-hover:text-blue-600 transition-colors">
                  <service.icon size={36} strokeWidth={1} />
                </div>
                <span className="text-[10px] font-bold text-zinc-200 group-hover:text-zinc-300 transition-colors">0{index + 1}</span>
              </div>
              <h3 className="text-xs font-bold text-zinc-900 mb-6 tracking-[0.3em] uppercase group-hover:translate-x-2 transition-transform">{service.title}</h3>
              <p className="text-zinc-400 text-[10px] font-medium tracking-widest leading-relaxed uppercase mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                {service.desc}
              </p>
              <div className="relative h-[1px] w-full bg-zinc-100 overflow-hidden">
                <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
