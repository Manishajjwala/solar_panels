import React from 'react';
import { ArrowRight, Sun } from 'lucide-react';
import ctaGraphicImg from '../assets/pdf_images/kusum_page_5.png';

export default function CTA() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-brand-blue-900 to-brand-blue-955 text-white relative overflow-hidden bg-brand-blue-950">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-brand-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-brand-logo-leaf/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 text-left">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Sun Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-emerald-500 text-white shadow-lg shadow-brand-emerald-500/30 animate-pulse-soft">
              <Sun className="h-6 w-6" />
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl leading-tight text-white">
                Start Your Solar Journey Today
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Join thousands of customers who are switching to clean and sustainable energy solutions.
              </p>
            </div>

            <div>
              <button
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-emerald-600/30 transition-all duration-300 hover:bg-brand-emerald-700 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: CTA Graphic (PM-KUSUM Image 5) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-800 p-2.5 shadow-2xl transition-transform duration-350 hover:scale-[1.01]">
              <img
                src={ctaGraphicImg}
                alt="Start your savings today, go Solar with ReNew 15"
                className="h-auto w-full max-w-[350px] rounded-2xl"
                loading="lazy"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
