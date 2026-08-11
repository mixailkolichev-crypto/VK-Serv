import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award, ShieldCheck, Check, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { DEFAULT_WA_MESSAGE, getWhatsAppUrl } from '../data/content';
import { CardContainer, CardBody, CardItem } from './ui/3d-card';

const portraitImg = 'https://i.postimg.cc/FRf16RLP/kazaska.png';

interface LeadershipSectionProps {
  lang: Language;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ lang }) => {
  const whatsappUrl = getWhatsAppUrl(
    lang === 'ru'
      ? 'Здравствуйте! Я прочитал обращение руководителя Айгерим Байгудиновой и хочу проконсультироваться.'
      : 'Сәлеметсіз бе! Мен басшы Әйгерім Байғудинованың үндеуін оқыдым және кеңес алғым келеді.'
  );

  return (
    <section id="leadership" className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
            {lang === 'ru' ? 'О РУКОВОДИТЕЛЕ И ЦЕННОСТЯХ' : 'БАСШЫЛЫҚ ЖӘНЕ ҚҰНДЫЛЫҚТАР'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'ru' ? 'Слово нашего руководителя' : 'Басшымыздың сөзі'}
          </h2>
          <p className="text-slate-600 text-base">
            {lang === 'ru'
              ? 'Честный подход к сертификации, защита интересов предпринимателей и 100% юридическая прозрачность.'
              : 'Сертификаттауға адал көзқарас, кәсіпкерлердің мүдделерін қорғау және 100% заңды ашықтық.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Executive Portrait Card (Left Column) */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <CardContainer className="inter-var">
              <CardBody className="relative group/card mx-auto max-w-md w-full">
                {/* Outer Decorative Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-700/20 to-sky-400/20 rounded-3xl transform rotate-2 blur-lg pointer-events-none" />

                {/* Card Body */}
                <div className="relative bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-200/60 overflow-hidden">
                  <CardItem translateZ="60" className="w-full relative rounded-2xl overflow-hidden aspect-[3/4]">
                    <img
                      src={portraitImg}
                      alt="Айгерим Байгудинова — Руководитель VK-Sert"
                      className="w-full h-full object-cover object-top rounded-2xl group-hover/card:shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge Overlay */}
                    <CardItem translateZ="90" className="absolute bottom-4 left-4 right-4 bg-slate-900/85 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white w-auto">
                      <h3 className="text-lg font-bold">
                        {lang === 'ru' ? 'Айгерим Байгудинова' : 'Әйгерім Байғудинова'}
                      </h3>
                      <p className="text-xs text-emerald-400 font-medium">
                        {lang === 'ru' ? 'Руководитель агентства VK-Sert' : 'VK-Sert агенттігінің басшысы'}
                      </p>
                      <p className="text-[11px] text-slate-300 mt-1 flex items-center gap-1">
                        <Award className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{lang === 'ru' ? 'Эксперт с 10+ летним опытом в ЕАЭС' : 'ЕАЭО-да 10+ жылдық тәжірибесі бар сарапшы'}</span>
                      </p>
                    </CardItem>
                  </CardItem>

                  {/* Experience Stats Badge */}
                  <CardItem translateZ="40" className="mt-4 grid grid-cols-2 gap-3 text-center w-full">
                    <div className="bg-emerald-100/90 p-3 rounded-xl border border-emerald-300">
                      <p className="text-lg font-extrabold text-emerald-900">10+ лет</p>
                      <p className="text-[11px] text-slate-700 font-medium">
                        {lang === 'ru' ? 'личной практики' : 'жеке тәжірибе'}
                      </p>
                    </div>
                    <div className="bg-slate-100/80 p-3 rounded-xl border border-slate-200/60">
                      <p className="text-lg font-extrabold text-slate-900">0% рисков</p>
                      <p className="text-[11px] text-slate-600 font-medium">
                        {lang === 'ru' ? 'без скрытых платежей' : 'жасырын төлемсіз'}
                      </p>
                    </div>
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          </motion.div>

          {/* Leader Narrative & Quote (Right Column) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Quote Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50 relative">
              <Quote className="h-10 w-10 text-emerald-800/20 absolute top-6 right-6" />

              <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-medium italic">
                {lang === 'ru' ? (
                  `"Моя главная цель при создании VK-Sert — избавить казахстанских предпринимателей и импортёров от бюрократического хаоса. Мы не просто выдаём бумажку, а берём на себя полную юридическую ответственность за каждый оформленный документ. Мы работаем честно, открыто и быстро, потому что понимаем: каждый день простоя товара на таможне или блокировки на Kaspi стоит бизнесу огромных денег."`
                ) : (
                  `"VK-Sert компаниясын құрудағы басты мақсатым — қазақстандық кәсіпкерлер мен импорттаушыларды бюрократиялық әбігерден құтқару. Біз жай ғана қағаз беріп қана қоймай, әрбір рәсімделген құжат үшін толық заңды жауапкершілікті өз мойнымызға аламыз. Тауардың кеденде тоқтап қалуы немесе Kaspi-де бұғатталуы бизнесті шығынға ұшырататынын жақсы түсінеміз."`
                )}
              </p>

              {/* Guarantees List */}
              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {lang === 'ru' ? 'Принципы работы VK-Sert:' : 'VK-Sert жұмыс принциптері:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-emerald-800 text-white flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{lang === 'ru' ? 'Прозрачные фиксированные цены' : 'Ашық бекітілген бағалар'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-emerald-800 text-white flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{lang === 'ru' ? 'Только аккредитованные лаборатории' : 'Тек аккредиттелген зертханалар'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-emerald-800 text-white flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{lang === 'ru' ? 'Персональный эксперт на связи' : 'Байланыстағы жеке сарапшы'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-emerald-800 text-white flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{lang === 'ru' ? 'Бесплатная курьерская доставка' : 'Тегін курьерлік жеткізу'}</span>
                  </div>
                </div>
              </div>

              {/* Signature block */}
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {lang === 'ru' ? 'Айгерим Байгудинова' : 'Әйгерім Байғудинова'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lang === 'ru' ? 'Основатель и эксперт VK-Sert' : 'VK-Sert негізін қалаушысы'}
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md shadow-emerald-700/25 transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Задать вопрос лично' : 'Жеке сұрақ қою'}</span>
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
