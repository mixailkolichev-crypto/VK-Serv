import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { TESTIMONIALS_DATA, FAQ_DATA, getWhatsAppUrl } from '../data/content';
import { AnimatedTestimonials } from './ui/animated-testimonials';

interface TestimonialsFAQProps {
  lang: Language;
}

export const TestimonialsFAQ: React.FC<TestimonialsFAQProps> = ({ lang }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const testimonialsList = TESTIMONIALS_DATA.map((rev) => ({
    quote: rev.comment[lang],
    name: rev.name[lang],
    designation: `${rev.company[lang]} • ${rev.role[lang]}`,
    src: rev.avatar,
    verifiedDoc: rev.verifiedDoc,
    rating: rev.rating,
  }));

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials Block */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
              {lang === 'ru' ? 'ОТЗЫВЫ КЛИЕНТОВ' : 'КЛИЕНТТЕРДІҢ ПІКІРЛЕРІ'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'ru' ? 'Что о нас говорят предприниматели' : 'Кәсіпкерлер біз туралы не дейді'}
            </h2>
            <p className="text-slate-600 text-base">
              {lang === 'ru'
                ? 'Реальные истории решения сложных задач по сертификации для Kaspi, импорта и заводов.'
                : 'Kaspi, импорт және зауыттар үшін сертификаттау міндеттерін шешудің нақты оқиғалары.'}
            </p>
          </div>

          <AnimatedTestimonials testimonials={testimonialsList} autoplay={false} />
        </div>

        {/* FAQ Block */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
              {lang === 'ru' ? 'ВОПРОСЫ И ОТВЕТЫ' : 'СҰРАҚТАР МЕН ЖАУАПТАР'}
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'ru' ? 'Часто задаваемые вопросы' : 'Жиі қойылатын сұрақтар'}
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_DATA.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-emerald-800 transition-colors"
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-800' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                          {faq.answer[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Ask custom question banner */}
          <div className="mt-8 text-center bg-emerald-100/80 p-6 rounded-2xl border border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <p className="text-sm font-bold text-emerald-950">
                {lang === 'ru' ? 'Не нашли ответа на свой вопрос?' : 'Сұрағыңызға жауап таппадыңыз ба?'}
              </p>
              <p className="text-xs text-slate-600">
                {lang === 'ru' ? 'Эксперт проконсультирует вас бесплатно прямо сейчас.' : 'Сарапшы дәл қазір тегін кеңес береді.'}
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                lang === 'ru'
                  ? 'Здравствуйте! У меня есть вопрос по сертификации, которого нет в FAQ.'
                  : 'Сәлеметсіз бе! Менде FAQ-та жоқ сертификаттау бойынша сұрағым бар.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md shadow-emerald-700/25 transition-all whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{lang === 'ru' ? 'Задать вопрос эксперту' : 'Сарапшыға сұрақ қою'}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
