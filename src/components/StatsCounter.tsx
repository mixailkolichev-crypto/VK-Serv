import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Language } from '../types';
import { STATS_DATA } from '../data/content';

interface StatsCounterProps {
  lang: Language;
}

const CountUpNumber: React.FC<{ value: number; suffix: string; inView: boolean }> = ({
  value,
  suffix,
  inView,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1500; // ms
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsCounter: React.FC<StatsCounterProps> = ({ lang }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-12 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative emerald ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`pt-6 md:pt-0 ${idx !== 0 ? 'md:pl-8' : ''} space-y-1.5 text-center md:text-left`}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-emerald-400 tracking-tight font-mono">
                <CountUpNumber value={stat.value} suffix={stat.suffix} inView={isInView} />
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-100">
                {stat.label[lang]}
              </p>
              <p className="text-xs text-slate-400">
                {stat.sub[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
