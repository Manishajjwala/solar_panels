import React, { useState, useEffect } from 'react';
import { ShieldCheck, Trophy, Lightbulb } from 'lucide-react';

// Custom Counter Hook component
function AnimatedCounter({ target, suffix = "", duration = 1500 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [target, duration]);

  return <span>{count.toLocaleString('en-IN')}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-16 bg-brand-dark-pine text-white relative overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-0 right-1/4 -z-10 h-72 w-72 rounded-full bg-brand-logo-forest/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-logo-leaf/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Impact Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-logo-leaf">
            📈 Impact Section
          </p>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Driving a Sustainable Tomorrow
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
            Creating value through innovative solar technologies and contributing to India’s clean energy transition.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-center pt-8 border-t border-white/10">
          
          {/* Stat 1: Installations */}
          <div className="space-y-2 p-4">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-logo-forest/25 text-brand-logo-leaf">
              <Trophy className="h-5.5 w-5.5" />
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-brand-logo-leaf">
              <AnimatedCounter target={5000} suffix="+" />
            </div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300">
              Installations Deployed
            </p>
          </div>

          {/* Stat 2: States Served */}
          <div className="space-y-2 p-4">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-logo-forest/25 text-brand-logo-leaf">
              <ShieldCheck className="h-5.5 w-5.5" />
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-brand-logo-leaf">
              <AnimatedCounter target={25} suffix="+" />
            </div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300">
              States Served
            </p>
          </div>

          {/* Stat 3: Millions of Units / Clean Energy */}
          <div className="space-y-2 p-4">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-logo-forest/25 text-brand-logo-leaf">
              <Lightbulb className="h-5.5 w-5.5" />
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-brand-logo-leaf">
              <AnimatedCounter target={100} suffix="% Clean" />
            </div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300">
              Energy Generation
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
