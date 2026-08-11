import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, Send, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import {
  DISPLAY_PHONE,
  COMPANY_EMAIL,
  COMPANY_ADDRESS_RU,
  COMPANY_ADDRESS_KZ,
  WORKING_HOURS_RU,
  WORKING_HOURS_KZ,
  DEFAULT_WA_MESSAGE,
  getWhatsAppUrl,
} from '../data/content';

interface FooterCTAProps {
  lang: Language;
}

export const FooterCTA: React.FC<FooterCTAProps> = ({ lang }) => {
  const whatsappUrl = getWhatsAppUrl(DEFAULT_WA_MESSAGE[lang]);

  return (
    <footer id="contacts" className="bg-slate-900 text-white relative pt-20 pb-12 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top High-Conversion CTA Block */}
        <div className="bg-gradient-to-r from-emerald-900/90 via-slate-900 to-emerald-950 p-8 sm:p-12 rounded-3xl border border-emerald-500/30 shadow-2xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* CTA Left Column */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{lang === 'ru' ? 'БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ ЗА 5 МИНУТ' : '5 МИНУТТА ТЕГІН КЕҢЕС БЕРУ'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {lang === 'ru'
                  ? 'Нужен сертификат или декларация под ключ?'
                  : 'Толық сертификат немесе декларация керек пе?'}
              </h2>

              <p className="text-slate-300 text-base max-w-xl">
                {lang === 'ru'
                  ? 'Напишите нам в WhatsApp — эксперт VK-Sert бесплатно проверит ваш товар, подберёт код ТН ВЭД и зафиксирует минимальную цену.'
                  : 'WhatsApp-қа жазыңыз — VK-Sert сарапшысы тауарыңызды тегін тексереді және ең төменгі бағаны бекітеді.'}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-2xl shadow-xl shadow-emerald-900/40 border border-emerald-600/50 transition-all hover:scale-105"
                >
                  <MessageSquare className="h-5 w-5 fill-white" />
                  <span>{lang === 'ru' ? 'Написать руководителю в WhatsApp' : 'Басшыға WhatsApp-та жазу'}</span>
                </a>

                <a
                  href={`tel:+77051354235`}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-2xl border border-slate-700 transition-all"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>{DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>

            {/* Simulated Live Mobile WhatsApp Dialogue Preview (Right Column) */}
            <div className="lg:col-span-5 relative">
              <div className="max-w-xs mx-auto bg-slate-950 p-4 rounded-[32px] border-4 border-slate-800 shadow-2xl relative overflow-hidden">
                {/* Simulated Phone Top Speaker */}
                <div className="w-20 h-3 bg-slate-800 rounded-full mx-auto mb-3" />

                {/* WhatsApp Chat Header */}
                <div className="bg-emerald-800 p-2.5 rounded-xl flex items-center gap-2 text-white mb-3">
                  <div className="h-7 w-7 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-xs">
                    VK
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-none">VK-Sert Эксперт</p>
                    <p className="text-[9px] text-emerald-200">онлайн • Астана</p>
                  </div>
                </div>

                {/* WhatsApp Messages Stream */}
                <div className="space-y-2.5 text-[11px] font-sans">
                  <div className="bg-slate-800 p-2.5 rounded-xl rounded-tl-none max-w-[85%] text-slate-200">
                    <p>Здравствуйте! Нужен сертификат на детскую одежду для Kaspi. Какой срок?</p>
                    <span className="text-[8px] text-slate-400 block text-right mt-0.5">09:41</span>
                  </div>

                  <div className="bg-emerald-700/80 p-2.5 rounded-xl rounded-tr-none ml-auto max-w-[85%] text-white shadow-sm">
                    <p>Добрый день! Проверим ТН ВЭД. Оформим за 3 дня с включёнными испытаниями в реестре НЦЭ! 👍</p>
                    <span className="text-[8px] text-emerald-200 block text-right mt-0.5">09:42 ✓✓</span>
                  </div>
                </div>

                {/* Simulated Input Bar */}
                <div className="mt-3 bg-slate-800 p-2 rounded-xl flex items-center justify-between text-slate-400 text-[10px]">
                  <span>Задайте вопрос...</span>
                  <div className="h-6 w-6 rounded-lg bg-emerald-500 text-slate-900 flex items-center justify-center font-bold">
                    <Send className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Contacts & Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: About & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900 font-extrabold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                VK<span className="text-emerald-400">-Sert</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'ru'
                ? 'Ведущий центр сертификации и декларирования продукции в Казахстане и странах ЕАЭС. 100% официальные документы с внесением в государственный реестр.'
                : 'Қазақстанда және ЕАЭО елдерінде өнімді сертификаттау және декларациялау жөніндегі жетекші орталық.'}
            </p>
            <p className="text-[11px] text-slate-500">
              © 2016–2026 ТОО "VK-Sert Agency". All rights reserved.
            </p>
          </div>

          {/* Col 2: Official Address */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {lang === 'ru' ? 'Наш офис в Астане:' : 'Астанадағы кеңсеміз:'}
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{lang === 'ru' ? COMPANY_ADDRESS_RU : COMPANY_ADDRESS_KZ}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Clock className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{lang === 'ru' ? WORKING_HOURS_RU : WORKING_HOURS_KZ}</span>
            </div>
          </div>

          {/* Col 3: Direct Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {lang === 'ru' ? 'Контакты и почта:' : 'Байланыс және пошта:'}
            </h4>
            <a href={`tel:+77051354235`} className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-emerald-400 transition-colors">
              <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{DISPLAY_PHONE}</span>
            </a>
            <a href={`mailto:${COMPANY_EMAIL}`} className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-emerald-400 transition-colors">
              <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{COMPANY_EMAIL}</span>
            </a>
          </div>

          {/* Col 4: Map Preview Card */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {lang === 'ru' ? 'Карта проезда:' : 'Карта:'}
            </h4>
            <a
              href="https://yandex.kz/maps/?text=%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0+%D0%9A%D0%B5%D1%80%D0%B5%D0%B9+%D0%96%D0%B0%D0%BD%D0%B8%D0%B1%D0%B5%D0%BA+%D0%A5%D0%B0%D0%BD%D0%B4%D0%B0%D1%80+44%2F2"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-slate-800 p-3 rounded-2xl border border-slate-700 hover:border-emerald-500 transition-colors group relative overflow-hidden"
            >
              <div className="h-20 bg-slate-700/60 rounded-xl flex items-center justify-center text-slate-400 text-xs font-medium group-hover:text-emerald-400 transition-colors">
                <MapPin className="h-5 w-5 mr-1" />
                <span>2GIS / Яндекс Карта</span>
                <ExternalLink className="h-3 w-3 ml-1" />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block text-center">
                ул. Керей Жанибек Хандар, 44/2
              </span>
            </a>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>VK-Sert — Аккредитованный центр сертификации в Казахстане и ЕАЭС</p>
          <div className="flex gap-4">
            <a href="#services" className="hover:text-slate-300">Услуги</a>
            <a href="#faq" className="hover:text-slate-300">FAQ</a>
            <a href="#contacts" className="hover:text-slate-300">Контакты</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
