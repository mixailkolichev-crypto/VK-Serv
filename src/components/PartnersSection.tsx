import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Building2 } from 'lucide-react';
import { Language } from '../types';
import { PARTNERS_LOGOS } from '../data/content';

interface PartnersSectionProps {
  lang: Language;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({ lang }) => {
  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{lang === 'ru' ? 'НАМ ДОВЕРЯЮТ ЛИДЕРЫ РЫНКА' : 'НАРЫҚ КӨШБАСШЫЛАРЫ СЕНІМ БІЛДІРЕДІ'}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            {lang === 'ru'
              ? 'Оказываем комплексное сопровождение сертификации для крупнейших компаний Казахстана'
              : 'Қазақстанның ірі компаниялары үшін сертификаттауды кешенді сүйемелдейміз'}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PARTNERS_LOGOS.map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-800 transition-colors group"
            >
              <Building2 className="h-6 w-6 text-emerald-400/80 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-extrabold text-white tracking-tight">
                {partner.name}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                {partner.role}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
