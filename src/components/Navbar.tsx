import React, { useState, useEffect } from 'react';
import { Menu, X, Wrench, Phone } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Start', href: '#home' },
    { name: 'Usługi', href: '#services' },
    { name: 'O nas', href: '#about' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500 px-6 py-8',
        isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-zinc-100 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center transition-all">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <Wrench className={cn('w-5 h-5 transition-colors duration-500', isScrolled ? 'text-zinc-900' : 'text-zinc-100')} />
            <div className="absolute inset-0 bg-blue-500 blur-lg opacity-0 group-hover:opacity-40 transition-opacity" />
          </div>
          <span className={cn('font-bold text-sm tracking-[0.3em] uppercase font-display transition-colors duration-500', isScrolled ? 'text-zinc-900' : 'text-zinc-100')}>
            Serwis <span className="text-blue-600">Fast</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-[10px] font-bold tracking-[0.25em] uppercase transition-all hover:text-blue-600',
                isScrolled ? 'text-zinc-500' : 'text-zinc-300'
              )}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48600000000"
            className={cn(
              'flex items-center gap-3 px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all border',
              isScrolled 
                ? 'bg-zinc-900 text-white border-zinc-900 hover:bg-blue-600 hover:border-blue-600' 
                : 'bg-white/10 text-white border-white/20 hover:bg-white hover:text-zinc-900'
            )}
          >
            <Phone size={12} />
            600 000 000
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={isScrolled ? 'text-gray-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-950 border-t border-slate-800 md:hidden animate-in fade-in slide-in-from-top-1 duration-300">
          <div className="flex flex-col p-8 gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase py-2 border-b border-white/5"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+48600000000"
              className="flex items-center justify-center gap-3 bg-blue-600 text-white py-4 text-xs font-bold tracking-widest uppercase transition-all"
            >
              <Phone size={16} />
              Zadzwoń teraz
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
