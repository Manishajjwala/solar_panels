import React from 'react';
import { BadgeCheck, Tractor, Home, Leaf } from 'lucide-react';
import kusumHeaderImg from '../assets/pdf_images/kusum_page_1.png';
import bhiwaniImg from '../assets/pdf_images/kusum_page_2.png';
import dausaImg from '../assets/pdf_images/kusum_page_3.png';
import gunturKusumImg from '../assets/pdf_images/kusum_page_4.png';

export default function KusumSection() {
  const kusumProjects = [
    {
      title: 'Bhiwani, Haryana',
      capacity: '2.55 MWp',
      scheme: 'KUSUM A Scheme',
      partner: 'Sun Photonics Pvt. Ltd.',
      image: bhiwaniImg,
    },
    {
      title: 'Dausa, Rajasthan',
      capacity: '3.1 MW',
      scheme: 'KUSUM C Scheme',
      partner: 'Cosine Power Pvt Ltd',
      image: dausaImg,
    },
    {
      title: 'Guntur, Andhra Pradesh',
      capacity: '100 kW',
      scheme: 'KUSUM C Scheme',
      partner: 'Sunworks',
      image: gunturKusumImg,
    },
  ];

  const homeownerBenefits = [
    { title: 'Lower Electricity Bills', desc: 'Achieve up to 100% savings, bringing your monthly utility bill down to zero.' },
    { title: 'Clean Energy', desc: 'Reduce carbon footprint and offset over 800kg of CO2 per year using solar power.' },
    { title: 'Government Subsidy', desc: 'Claim up to ₹78,000 direct bank subsidy clearance under the national scheme.' },
  ];

  const farmerBenefits = [
    { title: 'Solar Pumping', desc: 'Run agricultural irrigation pumps 24/7 with zero dependence on irregular grid power.' },
    { title: 'Reduced Costs', desc: 'Eliminate expensive diesel costs for water pump generators, increasing take-home income.' },
    { title: 'Sustainable Agriculture', desc: 'Power crop fields with clean solar, ensuring sustainable irrigation and green farming.' },
  ];

  return (
    <section id="solutions" className="py-16 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* SECTION 1: GOVERNMENT SCHEMES & KUSUM CARDS */}
        <div className="space-y-12">
          {/* Section Header with split layout to show Kusum Image 1 */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 text-left">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-emerald-600">
                🌾 Agriculture Solutions
              </p>
              <h2 className="text-3xl font-extrabold text-brand-blue-900 sm:text-4xl leading-tight">
                Empowering Farmers with Solar Energy
              </h2>
              <p className="text-slate-500 leading-relaxed text-sm font-semibold">
                Supporting agricultural communities with innovative solar solutions that power fields, farmers and families.
              </p>
              <p className="text-slate-550 leading-relaxed text-xs">
                Under the PM-KUSUM Scheme, we install high-efficiency solar water pumps and grid-connected solar power plants to ensure a sustainable livelihood for farmers across India.
              </p>
            </div>

            {/* Kusum Header Image (Kusum Image 1) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-2.5 shadow-xl transition-transform duration-300 hover:scale-[1.01]">
                <img
                  src={kusumHeaderImg}
                  alt="Solar powering fields, farmers, and families"
                  className="h-auto w-full max-w-[380px] rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* KUSUM Cards Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {kusumProjects.map((project, idx) => (
              <div
                key={idx}
                className="bg-slate-50/70 border border-slate-200/60 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-fill"
                    loading="lazy"
                  />
                </div>

                {/* Card Details */}
                <div className="p-6 text-left flex-grow flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-extrabold text-brand-blue-900">
                      {project.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-sm font-black text-brand-emerald-700 bg-brand-emerald-50 px-2 py-0.5 rounded-lg border border-brand-emerald-100/50">
                      {project.capacity}
                    </span>
                  </div>

                  <div className="border-t border-slate-200/80 pt-4">
                    <span className="text-[9px] font-bold text-slate-450 uppercase tracking-widest block">
                      EPC Developer
                    </span>
                    <span className="text-xs font-semibold text-slate-700 block mt-0.5">
                      {project.partner}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: BENEFITS SUB-GRID (HOMEOWNERS VS FARMERS) */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-8 sm:p-12">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <h3 className="text-2xl font-extrabold text-brand-blue-900">
              Double-Impact Benefits
            </h3>
            <p className="text-sm text-slate-500">
              Whether you are looking to zero out your home electricity bills or power your agricultural pumps, we have the ideal system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left: Homeowner Benefits */}
            <div className="space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-emerald-50 text-brand-emerald-750">
                  <Home className="h-5.5 w-5.5" />
                </div>
                <h4 className="text-lg font-black text-brand-blue-900">For Homeowners</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Switch your rooftop into a private clean power station under the **PM Surya Ghar Yojana**.
              </p>

              <div className="space-y-4 pt-2">
                {homeownerBenefits.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <BadgeCheck className="h-5 w-5 text-brand-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-bold text-brand-blue-900">{item.title}</h5>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Farmer Benefits */}
            <div className="space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-emerald-50 text-brand-emerald-750">
                  <Tractor className="h-5.5 w-5.5" />
                </div>
                <h4 className="text-lg font-black text-brand-blue-900">For Farmers</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Solarize agricultural pumping loads and feeders under the national **PM-KUSUM Scheme**.
              </p>

              <div className="space-y-4 pt-2">
                {farmerBenefits.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <Leaf className="h-5 w-5 text-brand-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-bold text-brand-blue-900">{item.title}</h5>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
