import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqList = [
    {
      q: "How fast is the subsidy credited under PM Surya Ghar Yojana?",
      a: "Very fast! Once physical installation is complete and the DGVCL net-metering setup is installed, we upload the commissioning report to the national portal. The subsidy (up to ₹78,000 for 3kWp+ systems) is credited directly to your bank account within 30 days. ReNew 15 manages the entire portal filing process for you."
    },
    {
      q: "Do solar panels work on cloudy or rainy days in Gujarat?",
      a: "Yes! Solar panels generate electricity from light particles (photons), not heat. While production will drop by 50% to 70% during heavy cloud cover or rain, they still produce power. Ahmedabad enjoys over 300+ days of clear sunshine, meaning summer and winter production easily offsets any monsoon dip."
    },
    {
      q: "Will installing solar panels cause roof leaks or structural damage?",
      a: "Absolutely not. For RCC flat roofs, we use heavy concrete ballast blocks that hold the structures secure without drilling into your roof slab. For sloped metallic sheet roofs, we use premium aluminum rails with EPDM rubber waterproofing pads and high-strength fasteners to prevent any leaks."
    },
    {
      q: "How does net-metering work for my residential bill?",
      a: "A net meter is a dual-way meter that replaces your current meter. It tracks power imported from the grid (when solar is off) and power exported to the grid (when solar generates excess during the day). At the end of the month, your bill only charges you for the 'net' power consumed. If exports exceed imports, DGVCL rolls over the credits to next month's bill."
    },
    {
      q: "What maintenance do the solar panels require?",
      a: "Solar panels have no moving parts, making them extremely low maintenance. Homeowners simply need to clean the dust off the panels with plain tap water once every 10–15 days. Our smart mobile app monitors system efficiency and will alert you if dust build-up is significantly reducing your power output."
    }
  ];

  const toggleAccordion = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-emerald-600">
            Common Doubts
          </p>
          <h2 className="text-3xl font-extrabold text-brand-blue-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500">
            Answers to common questions homeowners in Ahmedabad ask when transitioning to rooftop solar.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqList.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer transition-colors duration-200 hover:bg-slate-50/50"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3.5 pr-4">
                    <HelpCircle className="h-5 w-5 text-brand-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-extrabold text-brand-blue-900">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-emerald-600' : ''}`} />
                </button>

                {/* Animated collapse/expand block */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-slate-100' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 sm:p-6 text-left text-xs sm:text-sm text-slate-550 leading-relaxed bg-slate-50/30">
                    {item.a}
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
