import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Container, ShoppingBag, Factory, Award, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { TARGET_AUDIENCE_DATA, getWhatsAppUrl } from '../data/content';

interface AudienceSectionProps {
  lang: Language;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({ lang }) => {
  const [selectedAudience, setSelectedAudience] = useState(TARGET_AUDIENCE_DATA[0].id);

  const getAudienceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Container': return <Container className="h-6 w-6 stroke-[2.2]" />;
      case 'ShoppingBag': return <ShoppingBag className="h-6 w-6 stroke-[2.2]" />;
      case 'Factory': return <Factory className="h-6 w-6 stroke-[2.2]" />;
      case 'Award': return <Award className="h-6 w-6 stroke-[2.2]" />;
      default: return <Container className="h-6 w-6 stroke-[2.2]" />;
    }
  };

  const activeData = TARGET_AUDIENCE_DATA.find((a) => a.id === selectedAudience) || TARGET_AUDIENCE_DATA[0];

  return (
    <section id="audience" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
            {lang === 'ru' ? 'ДЛЯ КОГО МЫ РАБОТАЕМ' : 'КІМГЕ КӨМЕКТЕСЕМІЗ'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'ru' ? 'Решения под потребности вашего бизнеса' : 'Сіздің бизнесіңіздің қажеттіліктеріне арналған шешімдер'}
          </h2>
          <p className="text-slate-600 text-base">
            {lang === 'ru'
              ? 'Специализированные пакеты разрешительных документов для разного масштаба и сферы.'
              : 'Әртүрлі ауқым мен салаға арналған рұқсат құжаттарының арнайы пакеттері.'}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {TARGET_AUDIENCE_DATA.map((aud) => {
            const isSelected = selectedAudience === aud.id;
            return (
              <button
                key={aud.id}
                onClick={() => setSelectedAudience(aud.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col gap-2 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/15 scale-[1.02]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-800'}`}>
                    {getAudienceIcon(aud.icon)}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${isSelected ? 'bg-slate-800 text-emerald-300' : 'bg-slate-200 text-slate-700'}`}>
                    {aud.badge[lang]}
                  </span>
                </div>
                <p className="text-xs font-bold mt-1 line-clamp-2">
                  {aud.title[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Content Detail Card */}
        <motion.div
          key={selectedAudience}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-700 text-white shadow-lg shadow-emerald-700/30">
                  {getAudienceIcon(activeData.icon)}
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {activeData.badge[lang]}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {activeData.title[lang]}
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200/60 text-xs sm:text-sm text-rose-900 font-medium">
                  <span className="font-bold text-rose-700 block mb-1">
                    ❌ {lang === 'ru' ? 'Главная проблема и риск:' : 'Негізгі мәселе мен қауіп:'}
                  </span>
                  {activeData.problem[lang]}
                </div>

                <div className="bg-emerald-100/80 p-4 rounded-2xl border border-emerald-300 text-xs sm:text-sm text-emerald-950 font-medium">
                  <span className="font-bold text-emerald-900 block mb-1">
                    ✅ {lang === 'ru' ? 'Решение от VK-Sert:' : 'VK-Sert компаниясының шешімі:'}
                  </span>
                  {activeData.solution[lang]}
                </div>
              </div>
            </div>

            {/* Recommended Docs Box */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 space-y-4 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {lang === 'ru' ? 'Рекомендуемый пакет документов:' : 'Ұсынылатын құжаттар пакеті:'}
              </h4>

              <div className="space-y-2">
                {activeData.recommendedDocs[lang].map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsAppUrl(
                  lang === 'ru'
                    ? `Здравствуйте! Нужен пакет документов для категории "${activeData.title[lang]}"`
                    : `Сәлеметсіз бе! "${activeData.title[lang]}" санаты үшін құжаттар пакеті керек`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md shadow-emerald-700/25 transition-all mt-4"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Рассчитать для моего бизнеса' : 'Бизнесім үшін есептеу'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
