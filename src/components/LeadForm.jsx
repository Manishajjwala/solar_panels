import React, { useState } from 'react';
import { User, Phone, MapPin, Sparkles, CheckCircle, ShieldAlert, Loader2, Info } from 'lucide-react';
import homePage5 from '../assets/pdf_images/home_page_5.png';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, loading, success
  const [monthlyBill, setMonthlyBill] = useState(3000);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Dynamic calculations for the B2C Savings Calculator
  const systemSize = Math.max(1, Math.min(10, Math.round(monthlyBill / 1200)));
  const monthlySavings = systemSize * 120 * 8; // ~120 units per kW * ₹8 average tariff
  const panelCount = systemSize * 2; // High-efficiency 550W TOPCon panels
  const subsidy = systemSize === 1 ? 30000 : systemSize === 2 ? 60000 : 78000;

  const validate = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) {
      tempErrors.fullName = 'Full name is required';
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!formData.mobile) {
      tempErrors.mobile = 'Mobile number is required';
    } else if (!mobileRegex.test(formData.mobile)) {
      tempErrors.mobile = 'Enter a valid 10-digit mobile number';
    }

    const pinRegex = /^[0-9]{6}$/;
    if (!formData.pincode) {
      tempErrors.pincode = 'Pincode is required';
    } else if (!pinRegex.test(formData.pincode)) {
      tempErrors.pincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile' || name === 'pincode') {
      const numericVal = value.replace(/[^0-9]/g, '');
      setFormData({ ...formData, [name]: numericVal });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    validate();
  };

  const shouldShowError = (name) => {
    return submitted || touched[name];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!validate()) return;

    setStatus('loading');
    
    setTimeout(() => {
      setStatus('success');
    }, 2000);
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 relative overflow-hidden border-t border-slate-100">
      <div id="lead-form" className="absolute top-0" />
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-brand-emerald-100/30 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-brand-blue-100/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Two-Column B2C Lead Funnel Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          
          {/* Left Column: Trust & Calculator Card */}
          <div className="lg:col-span-6 text-left space-y-6">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-emerald-600">
              Savings Estimator
            </span>
            <h2 className="text-3xl font-black text-brand-blue-900 sm:text-4xl leading-tight">
              Calculate Your Rooftop Solar Power Potential
            </h2>
            <p className="text-slate-500 leading-relaxed text-sm">
              Use our interactive savings slider below to estimate how much your family will save, how many panels you require, and the direct government subsidy you can receive under PM Surya Ghar Muft Bijli Yojana.
            </p>

            {/* Savings Calculator Card */}
            <div className="bg-white rounded-2xl border border-brand-blue-100 shadow-xl p-6 sm:p-7 space-y-5">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-extrabold text-brand-blue-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles className="h-4.5 w-4.5 text-brand-emerald-600 animate-pulse" />
                  Solar Savings Estimator
                </h4>
                <span className="text-[10px] font-bold text-brand-emerald-700 bg-brand-emerald-50 px-2 py-0.5 rounded-lg border border-brand-emerald-100/50">
                  Govt. Approved
                </span>
              </div>
              
              {/* Slider Input */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs sm:text-sm font-bold text-slate-700">
                  <span>Your Monthly Electricity Bill:</span>
                  <span className="text-brand-emerald-700 font-extrabold text-base sm:text-lg">
                    ₹{monthlyBill.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="15000"
                  step="500"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-emerald-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold tracking-wider">
                  <span>₹1,000</span>
                  <span>₹5,000</span>
                  <span>₹10,000</span>
                  <span>₹15,000+</span>
                </div>
              </div>

              {/* Outputs Summary Grid */}
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs">
                <div className="space-y-0.5">
                  <span className="text-slate-400 font-bold block uppercase text-[9px] tracking-wider">Recommended System</span>
                  <span className="font-extrabold text-brand-blue-900 text-lg sm:text-xl block">{systemSize} kWp</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-slate-400 font-bold block uppercase text-[9px] tracking-wider">Est. Monthly Savings</span>
                  <span className="font-extrabold text-brand-emerald-700 text-lg sm:text-xl block">~₹{monthlySavings.toLocaleString('en-IN')}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-slate-400 font-bold block uppercase text-[9px] tracking-wider">Government Subsidy</span>
                  <span className="font-extrabold text-brand-blue-900 text-lg sm:text-xl block">₹{subsidy.toLocaleString('en-IN')}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-slate-400 font-bold block uppercase text-[9px] tracking-wider">High-Efficiency Panels</span>
                  <span className="font-extrabold text-slate-700 text-lg sm:text-xl block">{panelCount} TOPCon</span>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-[10px] text-slate-500 leading-normal">
                <Info className="h-4.5 w-4.5 shrink-0 text-brand-emerald-600 mt-0.5" />
                <p>
                  Calculated based on standard solar yield maps in India using high-efficiency 550W bifacial solar panels and an average grid tariff rate of ₹8/unit.
                </p>
              </div>
            </div>

            {/* Autocomplete verified brand search mockup */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200/80 max-w-md shadow-sm">
              <img
                src={homePage5}
                alt="Search for ReNew Solar Panels online"
                className="w-24 h-auto rounded-xl"
                loading="lazy"
              />
              <p className="text-xs text-slate-500 text-center sm:text-left leading-normal font-semibold">
                Search <strong>"ReNew Solar Panels"</strong> online to verify our official empanelment and check thousands of reviews.
              </p>
            </div>

          </div>

          {/* Right Column: Lead Form Card */}
          <div className="lg:col-span-6 flex justify-center w-full lg:sticky lg:top-24">
            <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-6 sm:p-10 text-left">
              
              {status !== 'success' ? (
                <>
                  {/* Form Header */}
                  <div className="space-y-2 mb-6 text-center sm:text-left">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-emerald-50 text-brand-emerald-600 mb-2">
                      <Sparkles className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-xl font-black text-brand-blue-900 sm:text-2xl">
                      Book Free Roof Survey
                    </h3>
                    <p className="text-xs text-slate-500">
                      Submit details to get your customized 3D rooftop design and subsidy estimate.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label htmlFor="fullName" className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <div className="relative rounded-xl shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                          <User className="h-4 w-4" />
                        </div>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="e.g. Ramesh Patel"
                          disabled={status === 'loading'}
                          className={`block w-full rounded-xl border py-3 pl-10 pr-4 text-xs sm:text-sm font-semibold focus:outline-none transition-all ${
                            shouldShowError('fullName') && errors.fullName
                              ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                              : 'border-slate-200 bg-slate-50/50 focus:border-brand-emerald-500 focus:bg-white focus:ring-1 focus:ring-brand-emerald-500'
                          }`}
                        />
                      </div>
                      <div className="h-5">
                        {shouldShowError('fullName') && errors.fullName && (
                          <span className="text-xs text-rose-500 font-bold block mt-0.5">{errors.fullName}</span>
                        )}
                      </div>
                    </div>

                    {/* Mobile Number */}
                    <div className="space-y-1">
                      <label htmlFor="mobile" className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                        Mobile Number
                      </label>
                      <div className="relative rounded-xl shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                          <Phone className="h-4 w-4" />
                        </div>
                        <input
                          type="text"
                          id="mobile"
                          name="mobile"
                          maxLength="10"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="10-digit mobile number"
                          disabled={status === 'loading'}
                          className={`block w-full rounded-xl border py-3 pl-10 pr-4 text-xs sm:text-sm font-semibold focus:outline-none transition-all ${
                            shouldShowError('mobile') && errors.mobile
                              ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                              : 'border-slate-200 bg-slate-50/50 focus:border-brand-emerald-500 focus:bg-white focus:ring-1 focus:ring-brand-emerald-500'
                          }`}
                        />
                      </div>
                      <div className="h-5">
                        {shouldShowError('mobile') && errors.mobile && (
                          <span className="text-xs text-rose-500 font-bold block mt-0.5">{errors.mobile}</span>
                        )}
                      </div>
                    </div>

                    {/* Local Pincode */}
                    <div className="space-y-1">
                      <label htmlFor="pincode" className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                        Local Pincode
                      </label>
                      <div className="relative rounded-xl shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <input
                          type="text"
                          id="pincode"
                          name="pincode"
                          maxLength="6"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          placeholder="e.g. 380001"
                          disabled={status === 'loading'}
                          className={`block w-full rounded-xl border py-3 pl-10 pr-4 text-xs sm:text-sm font-semibold focus:outline-none transition-all ${
                            shouldShowError('pincode') && errors.pincode
                              ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                              : 'border-slate-200 bg-slate-50/50 focus:border-brand-emerald-500 focus:bg-white focus:ring-1 focus:ring-brand-emerald-500'
                          }`}
                        />
                      </div>
                      <div className="h-5">
                        {shouldShowError('pincode') && errors.pincode && (
                          <span className="text-xs text-rose-500 font-bold block mt-0.5">{errors.pincode}</span>
                        )}
                      </div>
                    </div>

                    {/* Consent Text */}
                    <div className="flex gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-slate-500 text-[10px]">
                      <ShieldAlert className="h-4 w-4 shrink-0 text-slate-400" />
                      <p>
                        By clicking below, you agree to receive SMS, calls, or WhatsApp updates regarding your free 3D design and roof survey.
                      </p>
                    </div>

                    {/* Action Submit */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-emerald-600 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-brand-emerald-600/30 transition-all duration-300 hover:bg-brand-emerald-700 hover:shadow-xl hover:shadow-brand-emerald-700/40 hover:-translate-y-0.5 disabled:bg-slate-400 disabled:shadow-none cursor-pointer"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4.5 w-4.5 animate-spin" />
                          <span>Generating 3D Design...</span>
                        </>
                      ) : (
                        <span>Get Free 3D Rooftop Layout Design</span>
                      )}
                    </button>

                  </form>
                </>
              ) : (
                /* Success State */
                <div className="text-center py-6 space-y-6">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-emerald-100 text-brand-emerald-600 shadow-md">
                    <CheckCircle className="h-9 w-9" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xl font-black text-brand-blue-900">
                      Congratulations, {formData.fullName}!
                    </h4>
                    <p className="text-xs text-slate-500 font-semibold">
                      Your request has been received. Our Solar Architect is generating your layout.
                    </p>
                  </div>

                  {/* Wireframe Mock */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 space-y-4">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Rooftop Layout</span>
                      <span className="text-brand-emerald-600 animate-pulse">Processing...</span>
                    </div>
                    
                    <div className="h-28 w-full border border-dashed border-slate-200 rounded-xl bg-white flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-10">
                        {Array.from({ length: 24 }).map((_, idx) => (
                          <div key={idx} className="border border-slate-900" />
                        ))}
                      </div>
                      <div className="h-14 w-28 border-2 border-brand-emerald-500/25 bg-brand-emerald-500/5 rounded-md flex flex-wrap p-1 gap-1 content-center justify-center rotate-12 relative shadow-inner">
                        {Array.from({ length: 8 }).map((_, idx) => (
                          <div key={idx} className="h-2 w-4 bg-brand-emerald-500 rounded-sm" />
                        ))}
                      </div>
                      <span className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-400">
                        PIN: {formData.pincode}
                      </span>
                    </div>

                    <div className="text-left space-y-1.5 border-t border-slate-100 pt-3">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-650">
                        <span>Survey Officer Assigned:</span>
                        <span className="font-extrabold text-brand-blue-900">Ankit Vyas</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-semibold text-slate-650">
                        <span>Contact Number:</span>
                        <span className="font-extrabold text-brand-blue-900">+91 98980 12345</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-normal">
                    A confirmation code and scheduling link have been sent to <strong>+91 {formData.mobile}</strong>.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
