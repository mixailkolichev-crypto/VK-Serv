import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, FileText, FileCheck, Cpu, FlaskConical, ArrowRight, CheckCircle2, MessageSquare, X, Clock, Tag, MapPin, Truck } from 'lucide-react';
import { Language, ServiceItem } from '../types';
import { SERVICES_DATA, getWhatsAppUrl } from '../data/content';
import KazakhstanMap from './ui/kazakhstan-map';

interface ServicesGridProps {
  lang: Language;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ lang }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
      case 'FileText': return <FileText className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
      case 'FileCheck': return <FileCheck className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
      case 'Cpu': return <Cpu className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
      case 'FlaskConical': return <FlaskConical className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
      default: return <ShieldCheck className="h-6 w-6 text-emerald-800 stroke-[2.2]" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Kazakhstan Map on Right Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
              {lang === 'ru' ? 'КЛЮЧЕВЫЕ НАПРАВЛЕНИЯ' : 'НЕГІЗГІ БАҒЫТТАР'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {lang === 'ru' ? 'Услуги сертификации и декларирования' : 'Сертификаттау және декларациялау қызметтері'}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {lang === 'ru'
                ? 'Оформляем полный спектр разрешительной документации для импорта, производства, маркетплейсов и тендеров по всему Казахстану и странам ЕАЭС.'
                : 'Қазақстан және ЕАЭО елдері бойынша импорт, өндіріс, маркетплейстер мен тендерлер үшін рұқсат құжаттарының толық спектрін рәсімдейміз.'}
            </p>

            {/* Quick value props */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-2.5 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-sm">
                <Truck className="h-4 w-4 text-emerald-800 shrink-0" />
                <span>{lang === 'ru' ? 'Доставка оригинала по РК' : 'РК бойынша түпнұсқаны жеткізу'}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-sm">
                <MapPin className="h-4 w-4 text-emerald-800 shrink-0" />
                <span>{lang === 'ru' ? 'Охват всех регионов РК' : 'РК барлық аймақтарын қамту'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <KazakhstanMap />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-emerald-900/10 hover:border-emerald-600 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="h-12 w-12 rounded-xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                    {getIconComponent(service.icon)}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/60">
                    {service.badge[lang]}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {service.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {service.subtitle[lang]}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.description[lang]}
                </p>

                {/* Turnaround & Price tag */}
                <div className="pt-2 flex items-center justify-between text-xs font-semibold border-t border-slate-100 text-slate-700">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-emerald-800" />
                    <span>{service.turnaround[lang]}</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-900 bg-emerald-100/90 px-2.5 py-1 rounded-md border border-emerald-300 font-bold">
                    <Tag className="h-3 w-3 text-emerald-800" />
                    <span>{service.priceRange[lang]}</span>
                  </div>
                </div>

                {/* Deliverables checklist */}
                <div className="space-y-1.5 pt-1">
                  {service.deliverables[lang].slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 py-1"
                >
                  <span>{lang === 'ru' ? 'Подробнее' : 'Толығырақ'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={getWhatsAppUrl(`Здравствуйте! Меня интересует услуга: ${service.title[lang]}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm hover:shadow-emerald-800/30 transition-all"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-100/90 flex items-center justify-center text-emerald-800 shrink-0">
                    {getIconComponent(selectedService.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-900 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300">
                      {selectedService.badge[lang]}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {selectedService.title[lang]}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedService.description[lang]}
                </p>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Сроки оформления:</p>
                    <p className="text-sm font-bold text-slate-800">{selectedService.turnaround[lang]}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Стоимость под ключ:</p>
                    <p className="text-sm font-bold text-emerald-800">{selectedService.priceRange[lang]}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    {lang === 'ru' ? 'Что входит в услугу:' : 'Қызметке не кіреді:'}
                  </h4>
                  <div className="space-y-2">
                    {selectedService.deliverables[lang].map((del, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <p className="text-xs font-bold text-emerald-900">
                    {lang === 'ru' ? 'Часто заказывают для:' : 'Жиі тапсырыс беріледі:'}
                  </p>
                  <p className="text-xs text-slate-700 mt-1">
                    {selectedService.popularFor[lang]}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppUrl(`Здравствуйте! Хочу заказать услугу "${selectedService.title[lang]}"`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-lg shadow-emerald-700/25 transition-all"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Заказать в WhatsApp' : 'WhatsApp-та тапсырыс беру'}</span>
                  </a>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    {lang === 'ru' ? 'Закрыть' : 'Жабу'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
