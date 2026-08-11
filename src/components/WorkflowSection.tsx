import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Truck, ArrowRight, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { WORKFLOW_STEPS, getWhatsAppUrl } from '../data/content';

interface WorkflowSectionProps {
  lang: Language;
}

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({ lang }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="workflow" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
            {lang === 'ru' ? 'ПРОЗРАЧНЫЙ ПРОЦЕСС' : 'АШЫҚ ПРОЦЕСС'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'ru' ? 'Как мы работаем под ключ (5 шагов)' : 'Толық жұмыс істеу тәртібі (5 қадам)'}
          </h2>
          <p className="text-slate-600 text-base">
            {lang === 'ru'
              ? 'От первой заявки до получения оригиналов документов курьером прямо в руки.'
              : 'Алғашқы өтінімнен бастап құжаттардың түпнұсқасын курьерден алғанға дейін.'}
          </p>
        </div>

        {/* Step Numbers Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {WORKFLOW_STEPS.map((step, idx) => (
            <button
              key={step.number}
              onClick={() => setActiveStep(idx)}
              className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between relative ${
                activeStep === idx
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/20 scale-[1.02]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded-md ${
                    activeStep === idx ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  0{step.number}
                </span>
                <Clock className={`h-3.5 w-3.5 ${activeStep === idx ? 'text-emerald-400' : 'text-slate-400'}`} />
              </div>
              <p className="text-xs font-bold mt-3 line-clamp-1">
                {step.title[lang]}
              </p>
            </button>
          ))}
        </div>

        {/* Active Step Detailed Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-2xl shadow-slate-200/60 relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center justify-center text-lg shadow-md shadow-emerald-700/30">
                  {WORKFLOW_STEPS[activeStep].number}
                </span>
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {lang === 'ru' ? 'Шаг' : 'Қадам'} {WORKFLOW_STEPS[activeStep].number} из 5 • {WORKFLOW_STEPS[activeStep].duration[lang]}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {WORKFLOW_STEPS[activeStep].title[lang]}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-base leading-relaxed">
                {WORKFLOW_STEPS[activeStep].description[lang]}
              </p>

              <div className="pt-2 space-y-2">
                {WORKFLOW_STEPS[activeStep].details[lang].map((detail, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Action Box inside Step */}
            <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-4 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold text-slate-600">
                <Truck className="h-4 w-4 text-emerald-800" />
                <span>
                  {lang === 'ru' ? 'Доставка оригиналов по всей РК' : 'Бүкіл ҚР бойынша түпнұсқаларды жеткізу'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {lang === 'ru'
                  ? 'На каждом шаге вы получаете персональный отчет от эксперта.'
                  : 'Әр қадамда сіз сарапшыдан жеке есеп аласыз.'}
              </p>

              <a
                href={getWhatsAppUrl(
                  lang === 'ru'
                    ? `Здравствуйте! Хочу начать этап "${WORKFLOW_STEPS[activeStep].title[lang]}"`
                    : `Сәлеметсіз бе! "${WORKFLOW_STEPS[activeStep].title[lang]}" кезеңін бастағым келеді`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md shadow-emerald-700/25 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Начать этот шаг' : 'Осы қадамды бастау'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
