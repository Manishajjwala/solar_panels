import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Ramesh Patel',
      role: 'Homeowner, Ahmedabad',
      billSavings: '₹4,500/mo ➔ ₹350/mo',
      stars: 5,
      quote: "Summer AC bills used to stress us out completely. ReNew 15 handled the entire site survey, structural drawing approvals, and net-metering setup. The ₹78,000 subsidy under PM Surya Ghar Yojana got credited directly to my SBI account in 25 days. Outstanding service!",
      stat: '92% Bill Reduction',
    },
    {
      name: 'Rajesh Sharma',
      role: 'Homeowner, Salem (Tamil Nadu)',
      billSavings: '₹2,900/mo ➔ ₹0/mo',
      stars: 5,
      quote: "Balaji Renewable Solutions Pvt. Ltd. (our local EPC partner) installed our 2.7kW plant in a single afternoon. No damage to our metal sheet roof, extremely clean wiring layout, and neat support brackets. Our bill is literally zero now.",
      stat: 'Zero-Bill electricity',
    },
    {
      name: 'Dr. Anjana Rao',
      role: 'Society Secretary, Hyderabad',
      billSavings: '₹1.2L/mo ➔ ₹10K/mo',
      stars: 5,
      quote: "We partnered with Green Secure to deploy a 120kWp solar grid for our housing society. It runs all common area elevators, water pumps, and streetlights. Maintenance fees for our residents have dropped significantly. Best green investment!",
      stat: '₹1.1 Lakh Monthly Savings',
    },
  ];

  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-emerald-600">
            Customer Stories
          </p>
          <h2 className="text-3xl font-extrabold text-brand-blue-900 sm:text-4xl">
            Loved by Homeowners Across India
          </h2>
          <p className="text-slate-500">
            Hear from families and society representatives who have successfully switched to zero-bill living with ReNew 15.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviews.map((rev) => (
            <div
              key={rev.name}
              className="bg-slate-50/50 rounded-3xl border border-slate-200/60 p-6 sm:p-8 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden"
            >
              <Quote className="absolute -top-3 -right-3 h-20 w-20 text-slate-100 -z-0" />

              <div className="space-y-4 relative z-10 text-left">
                {/* Stars */}
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-500 stroke-none" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-650 italic leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              {/* Homeowner Meta */}
              <div className="border-t border-slate-200/60 pt-6 mt-6 text-left relative z-10 space-y-3">
                <div>
                  <h4 className="text-sm font-extrabold text-brand-blue-900">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-semibold">
                    {rev.role}
                  </p>
                </div>

                <div className="flex items-center justify-between bg-brand-emerald-50 rounded-xl px-3.5 py-2 border border-brand-emerald-100/50">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
                      Bill Impact
                    </span>
                    <span className="text-xs font-bold text-slate-700 block mt-0.5">
                      {rev.billSavings}
                    </span>
                  </div>
                  <span className="text-xs font-black text-brand-emerald-700 bg-white border border-brand-emerald-100 rounded-lg px-2.5 py-1">
                    {rev.stat}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
