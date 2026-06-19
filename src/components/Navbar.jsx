import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <button
          onClick={() => scrollToSection('#home')}
          className="flex items-center gap-2 focus:outline-none cursor-pointer"
          aria-label="ReNew 15 Home"
        >
          <img
            src={logoImg}
            alt="ReNew 15 Logo"
            className="h-16 sm:h-20 w-auto object-contain"
          />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-semibold text-slate-650 transition-colors duration-205 hover:text-brand-emerald-600 cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('#contact')}
            className="rounded-full bg-brand-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-emerald-600/20 transition hover:bg-brand-emerald-700 cursor-pointer"
          >
            Get Quote
          </button>
        </div>

        {/* Mobile menu hamburger button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-650 hover:bg-slate-100 hover:text-brand-blue-900"
            aria-label="Toggle navigation menu"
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
                className="text-left text-base font-semibold text-slate-655 hover:text-brand-emerald-600 py-1.5 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <hr className="border-slate-100" />
            <button
              onClick={() => scrollToSection('#contact')}
              className="w-full rounded-xl bg-brand-emerald-600 py-3 text-center text-base font-bold text-white shadow-md hover:bg-brand-emerald-700 transition cursor-pointer"
            >
              Get Quote
            </button>
          </nav>
        </div>
      )}
    </nav>
  );
}
