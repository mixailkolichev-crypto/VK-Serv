import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageSquare, ShieldCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { DEFAULT_WA_MESSAGE, getWhatsAppUrl } from '../data/content';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const whatsappUrl = getWhatsAppUrl(DEFAULT_WA_MESSAGE[lang]);

  const valueBullets = lang === 'ru'
    ? [
        'Гарантия легальности (запись в госреестре)',
        'Сжатые сроки — от 1 дня под ключ',
        'Работаем по всему Казахстану и ЕАЭС',
      ]
    : [
        'Заңдылық кепілдігі (мемлекеттік тізілімге енгізу)',
        'Қысқа мерзім — 1 күннен бастап',
        'Бүкіл Қазақстан мен ЕАЭО бойынша жұмыс істейміз',
      ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden text-white min-h-[90vh] flex items-center">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          src="https://www.image2url.com/r2/default/videos/1786438318739-0c390dad-c66a-4734-90bb-853b588d039b.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center lg:object-[75%_20%]"
        />
        {/* Soft gradient overlay focused on left for text readability, keeping face area on right bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
      </div>

      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10 w-full min-h-[75vh] flex flex-col justify-between py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          
          {/* Left Text Content Column - Pushed to far left edge */}
          <motion.div
            className="lg:col-span-6 space-y-6 text-left max-w-xl"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main H1 Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              {lang === 'ru' ? (
                <>
                  Сертификация товаров и услуг <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300">
                    под ключ
                  </span>{' '}
                  в Казахстане и ЕАЭС
                </>
              ) : (
                <>
                  Қазақстанда және ЕАЭО-да <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300">
                    толық сертификаттау
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed">
              {lang === 'ru'
                ? 'Помогаем бизнесу легально выходить на рынок Казахстана и ЕАЭС. Берём на себя все этапы — от бесплатной консультации и лабораторных испытаний до внесения в реестр.'
                : 'Бизнеске Қазақстан мен ЕАЭО нарығына заңды шығуға көмектесеміз. Кеңес беруден бастап тізілімге енгізуге дейінгі барлық кезеңдерді өз мойнымызға аламыз.'}
            </p>

            {/* Value Bullets */}
            <div className="space-y-2.5 pt-1">
              {valueBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-emerald-500/30 border border-emerald-400/50 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-slate-100">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex flex-col gap-1.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-2xl shadow-xl shadow-emerald-950/60 hover:scale-[1.02] active:scale-95 transition-all duration-200 border border-emerald-400/40"
                >
                  <MessageSquare className="h-5 w-5 fill-white/20" />
                  <span>
                    {lang === 'ru' ? 'Получить консультацию в WhatsApp' : 'WhatsApp-та консультация алу'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-xs text-slate-300 flex items-center justify-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" />
                  {lang === 'ru' ? 'Ответим в течение 5 минут' : '5 минут ішінде жауап береміз'}
                </span>
              </div>
            </div>

            {/* Trust Micro Badge */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center gap-6 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>{lang === 'ru' ? 'Аккредитованные лаборатории' : 'Аккредиттелген зертханалар'}</span>
              </div>
              <div className="h-3 w-[1px] bg-slate-700" />
              <div>
                <span>{lang === 'ru' ? 'Официальный реестр НЦЭ / ФСА' : 'ҰСӨ / ФСА ресми тізілімі'}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Showcase Column - Compact badges positioned in far corner to keep face visible */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-end justify-between self-stretch space-y-4 lg:space-y-0"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Top Right Corner Badge */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-slate-900/70 backdrop-blur-md p-4 rounded-2xl border border-slate-700/60 shadow-xl max-w-xs w-full lg:w-auto self-end"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">
                      {lang === 'ru' ? 'Реестр ЕАЭС' : 'ЕАЭО тізілімі'}
                    </h3>
                    <span className="text-[10px] font-extrabold text-emerald-300 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40">
                      100% {lang === 'ru' ? 'Гарантия' : 'Кепілдік'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                    {lang === 'ru'
                      ? 'Официальная запись в НЦЭ и выгрузка на Kaspi / WB'
                      : 'ҰСӨ тізіліміндегі ресми жазба'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bottom Right Corner Badge */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="bg-slate-900/70 backdrop-blur-md p-4 rounded-2xl border border-slate-700/60 shadow-xl max-w-xs w-full lg:w-auto self-end mt-auto"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-emerald-600 text-white font-bold shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {lang === 'ru' ? 'Сроки от 1 дня' : 'Мерзімі 1 күннен бастап'}
                    </p>
                    <p className="text-[10px] text-slate-300">
                      {lang === 'ru' ? 'Экспресс-оформление' : 'Экспресс құжаттар'}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-emerald-400 block">5000+</span>
                  <span className="text-[10px] text-slate-400">{lang === 'ru' ? 'выдано' : 'берілді'}</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
