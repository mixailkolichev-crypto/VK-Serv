import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Search, MessageSquare, CheckCircle2, FileSearch } from 'lucide-react';
import { Language } from '../types';
import { getWhatsAppUrl } from '../data/content';

interface RegistryCheckWidgetProps {
  lang: Language;
}

export const RegistryCheckWidget: React.FC<RegistryCheckWidgetProps> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearched(true);
  };

  return (
    <section className="py-12 bg-emerald-900 text-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-emerald-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-2 text-center md:text-left max-w-md">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <FileSearch className="h-3.5 w-3.5" />
              <span>{lang === 'ru' ? 'СЕРВИС ПРОВЕРКИ' : 'ТЕКСЕРУ СЕРВИСІ'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {lang === 'ru' ? 'Проверьте документ или товар в Реестре' : 'Құжатты немесе тауарды Тізілімнен тексеріңіз'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {lang === 'ru'
                ? 'Введите код ТН ВЭД, наименование товара или номер сертификата для бесплатной экспресс-экспертизы.'
                : 'СЭҚ ТН кодын, тауар атауын немесе сертификат нөмірін тегін тексеру үшін енгізіңіз.'}
            </p>
          </div>

          <div className="w-full max-w-md space-y-3">
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearched(false);
                  }}
                  placeholder={lang === 'ru' ? 'Например: Детская одежда или ЕАЭС KZ...' : 'Мысалы: Балалар киімі немесе ЕАЭО KZ...'}
                  className="w-full pl-9 pr-4 py-3 text-xs font-medium bg-slate-800 text-white border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-400"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-3 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shrink-0 transition-colors"
              >
                {lang === 'ru' ? 'Проверить' : 'Тексеру'}
              </button>
            </form>

            {searched && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800 p-3.5 rounded-xl border border-emerald-500/30 text-xs text-slate-200 space-y-2"
              >
                <p className="font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Запрос сформирован!' : 'Сұраныс қалыптасты!'}</span>
                </p>
                <p className="text-slate-300">
                  {lang === 'ru'
                    ? `Для мгновенного подтверждения статуса "${query}" в реестре НЦЭ/ФСА перейдите в WhatsApp.`
                    : `"${query}" тізілімдегі мәртебесін бірден растау үшін WhatsApp-қа өтіңіз.`}
                </p>
                <a
                  href={getWhatsAppUrl(
                    lang === 'ru'
                      ? `Здравствуйте! Проверьте, пожалуйста, в реестре статус: "${query}"`
                      : `Сәлеметсіз бе! Тізілімде мына мәртебені тексеріп беріңізші: "${query}"`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:underline pt-1"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Получить отчет от эксперта в WhatsApp' : 'WhatsApp-та сарапшы есебін алу'}</span>
                </a>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
