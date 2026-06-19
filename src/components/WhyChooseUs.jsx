import React from 'react';
import { Award, Zap, ShieldCheck, Leaf, PiggyBank } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'High-Efficiency Panels',
      description: 'Advanced TOPCon and PERC technology solar panels designed for maximum energy generation even in low-light conditions.',
      icon: Zap,
      color: 'text-brand-logo-leaf bg-brand-logo-leaf/10 border-brand-logo-leaf/20',
    },
    {
      title: '25 Years Warranty',
      description: 'Certified under rigorous international standards, backed by a 25-year panel performance warranty for ultimate security.',
      icon: ShieldCheck,
      color: 'text-brand-logo-forest bg-brand-logo-forest/10 border-brand-logo-forest/20',
    },
    {
      title: 'Sustainable Energy',
      description: 'Reduce your carbon footprint, combat climate change, and contribute directly to a cleaner, greener future.',
      icon: Leaf,
      color: 'text-brand-emerald-600 bg-brand-emerald-600/10 border-brand-emerald-600/20',
    },
    {
      title: 'Zero Damage Rooftop Fitting',
      description: 'Hassle-free roof installations using specialized structures to guarantee zero water leakage and roof damage.',
      icon: Award,
      color: 'text-brand-blue-800 bg-brand-blue-800/10 border-brand-blue-800/20',
    },
    {
      title: 'Long-Term Savings',
      description: 'Significantly reduce your monthly electricity bills from day one and enjoy massive cumulative savings.',
      icon: PiggyBank,
      color: 'text-brand-logo-forest bg-brand-logo-forest/10 border-brand-logo-forest/20',
    },
  ];

  return (
    <section id="about" className="py-16 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-logo-forest">
            Our Core Strengths
          </p>
          <h2 className="text-3xl font-extrabold text-brand-dark-pine sm:text-4xl">
            Why Choose Our Solar Solutions?
          </h2>
          <p className="text-slate-500">
            We deliver state-of-the-art residential solar systems built to last, engineered for high savings, and supported by local certified partners.
          </p>
        </div>

        {/* Features 5-Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={feat.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/60 bg-slate-50/40 p-6 sm:p-7 hover:bg-white hover:shadow-xl hover:border-transparent transition-all duration-300 text-left"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${feat.color} group-hover:-translate-y-1 transition-all duration-300`}>
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Title and description */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-brand-dark-pine leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
