import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import heroBannerImg from '../assets/pdf_images/home_page_1.png';

export default function Hero() {
  const scrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-sky-accent/20 via-white to-transparent py-12 lg:py-20 border-b border-brand-blue-100/40">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-brand-logo-leaf/20 blur-3xl" />
      <div className="absolute bottom-10 left-10 -z-10 h-96 w-96 rounded-full bg-brand-sky-accent/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Column: Heading and CTAs */}
          <div className="space-y-6 lg:col-span-7 text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-sky-accent/30 border border-brand-sky-accent px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-brand-emerald-700 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-emerald-600 animate-pulse" />
              PM Surya Ghar Yojana: Get up to ₹78,000 Govt. Subsidy instantly
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-extrabold leading-tight text-brand-blue-900 sm:text-5xl lg:text-6.5xl">
              Reduce Your Monthly Electricity Bill{' '}
              <span className="bg-gradient-to-r from-brand-emerald-600 to-brand-logo-leaf bg-clip-text text-transparent block sm:inline">
                Up To 90%
              </span>{' '}
              With Smart Solar Solutions
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Delivering reliable and high-efficiency smart solar solutions that help households maximize savings and build a sustainable future.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => scrollTo('#products')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-emerald-600/30 transition-all duration-300 hover:bg-brand-emerald-700 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-emerald-600 text-brand-emerald-600 px-8 py-3.5 text-base font-bold bg-transparent shadow-sm transition-all duration-350 hover:bg-brand-emerald-600 hover:text-white cursor-pointer"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Contact Us</span>
              </button>
            </div>

          </div>

          {/* Right Column: Hero Graphic (First PDF image) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-3 shadow-2xl shadow-slate-200/80 transition-transform duration-500 hover:scale-[1.01]">
              <img
                src={heroBannerImg}
                alt="PM Surya Ghar Muft Bijli Yojana banner featuring PM Narendra Modi"
                className="h-auto w-full max-w-[450px] rounded-2xl object-cover object-center"
                loading="eager"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
