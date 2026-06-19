import React, { useState } from 'react';
import { Menu, X, Sun, PhoneCall } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Benefits', href: '#benefits' },
    { name: 'Calculator', href: '#calculator' },
    { name: 'Completed Projects', href: '#projects' },
    { name: 'KUSUM Scheme', href: '#kusum' },
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-emerald-500 text-white shadow-md shadow-brand-emerald-500/20">
            <Sun className="h-6 w-6 animate-spin-slow" />
          </div>
          <div>
            <span className="font-display text-xl font-extrabold tracking-tight text-brand-blue-900 sm:text-2xl">
              ReNew<span className="text-brand-emerald-600"> 15</span>
            </span>
            <span className="block text-[9px] font-semibold tracking-wider text-brand-blue-800 uppercase">
              Zero-Bill Living
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-brand-emerald-600 cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+9118002081515"
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-emerald-600 transition"
          >
            <PhoneCall className="h-4 w-4 text-brand-emerald-500" />
            <span>1800-208-1515</span>
          </a>
          <button
            onClick={() => scrollToSection('#lead-form')}
            className="rounded-full bg-brand-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-emerald-600/20 transition-all duration-300 hover:bg-brand-emerald-700 hover:shadow-lg hover:shadow-brand-emerald-700/30 hover:-translate-y-0.5 cursor-pointer"
          >
            Book Free Survey
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-blue-900"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 shadow-inner">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-base font-semibold text-slate-600 hover:text-brand-emerald-600 py-1.5 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <hr className="my-2 border-slate-100" />
            <a
              href="tel:+9118002081515"
              className="flex items-center gap-2 text-base font-semibold text-slate-700 hover:text-brand-emerald-600 py-1.5"
            >
              <PhoneCall className="h-5 w-5 text-brand-emerald-500" />
              <span>Toll Free: 1800-208-1515</span>
            </a>
            <button
              onClick={() => scrollToSection('#lead-form')}
              className="w-full rounded-xl bg-brand-emerald-600 py-3 text-center text-base font-bold text-white shadow-md hover:bg-brand-emerald-700 transition cursor-pointer"
            >
              Book Free Survey
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
