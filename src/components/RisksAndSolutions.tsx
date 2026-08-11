import React from 'react';
import { motion } from 'motion/react';
import { XCircle, CheckCircle2, ShieldAlert, AlertTriangle, FileWarning, ArrowRight, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { getWhatsAppUrl } from '../data/content';

interface RisksAndSolutionsProps {
  lang: Language;
}

export const RisksAndSolutions: React.FC<RisksAndSolutionsProps> = ({ lang }) => {
  const risks = [
    {
      title: lang === 'ru' ? 'Неизвестно, нужен ли документ' : 'Құжаттың қажеттігі белгісіз',
      desc:
        lang === 'ru'
          ? 'Непонятно, подпадает ли товар под ТР ТС, нужна ли декларация или отказное письмо. Ошибка стоит штрафов.'
          : 'Тауар ТР ТК-ға жататыны немесе бас тарту хаты керек екені белгісіз. Қателік айыппұлға әкеледі.',
      icon: <FileWarning className="h-6 w-6 text-rose-500" />,
    },
    {
      title: lang === 'ru' ? 'Риск блокировки на Kaspi / WB' : 'Kaspi / WB бұғаттау қаупі',
      desc:
        lang === 'ru'
          ? 'Маркетплейсы дают 24 часа на предоставление сертификата с QR-кодом. Без него — карточку заблокируют.'
          : 'Маркетплейстер QR-коды бар сертификатты ұсынуға 24 сағат береді. Құжатсыз карточка бұғатталады.',
      icon: <AlertTriangle className="h-6 w-6 text-amber-500" />,
    },
    {
      title: lang === 'ru' ? 'Задержка груза на таможне' : 'Жүктің кеденде кідіруі',
      desc:
        lang === 'ru'
          ? 'Без действующего сертификата ЕАЭС таможенные органы не регистрируют ГТД. Начисляется платное хранение.'
          : 'Қолданыстағы ЕАЭО сертификатынсыз кеден органдары КДЖ тіркемейді. Ақылы сақтау есептеледі.',
      icon: <ShieldAlert className="h-6 w-6 text-rose-600" />,
    },
  ];

  const solutions = [
    {
      title: lang === 'ru' ? 'Бесплатная проверка за 10 минут' : '10 минутта тегін тексеру',
      desc:
        lang === 'ru'
          ? 'Эксперт точно определяет код ТН ВЭД и предлагает минимальный легальный пакет документов.'
          : 'Сарапшы СЭҚ ТН кодын дәл анықтайды және ең тиімді заңды құжаттар пакетін ұсынады.',
    },
    {
      title: lang === 'ru' ? '100% Внесение в Государственный реестр' : 'Мемлекеттік тізілімге 100% енгізу',
      desc:
        lang === 'ru'
          ? 'Все документы регистрируются в базе ФСА/НЦЭ с валидным QR-кодом для модераторов маркетплейсов.'
          : 'Барлық құжаттар модераторларға арналған QR-кодымен ФСА/ҰСӨ базасында тіркеледі.',
    },
    {
      title: lang === 'ru' ? 'Срочное оформление под ключ' : 'Шұғыл толық рәсімдеу',
      desc:
        lang === 'ru'
          ? 'Выдаём отказные письма за 1 день, декларации за 1-2 дня. Очистка таможни проходит без задержек.'
          : 'Бас тарту хаттарын 1 күнде, декларацияларды 1-2 күнде береміз. Кедендік ресімдеу кедергісіз өтеді.',
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider">
            {lang === 'ru' ? 'РИСКИ И РЕШЕНИЯ' : 'ҚАУІПТЕР МЕН ШЕШІМДЕР'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {lang === 'ru' ? 'Знакомые ситуации при импорте и продажах?' : 'Импорт пен сатудағы таныс жағдайлар?'}
          </h2>
          <p className="text-slate-400 text-base">
            {lang === 'ru'
              ? 'Как нелегитимные сертификаты и задержки ставят под угрозу весь ваш бизнес.'
              : 'Заңсыз сертификаттар мен кідірістер бүкіл бизнесіңізге қалай қауіп төндіреді.'}
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Risks / Pain Points */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/60 border border-slate-700/80 p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-slate-700/80">
                <div className="h-10 w-10 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400 font-bold text-lg">
                  ❌
                </div>
                <div>
                  <h3 className="text-xl font-bold text-rose-400">
                    {lang === 'ru' ? 'Риски при самостоятельной работе' : 'Өз бетінше жұмыс істеу қауіптері'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {lang === 'ru' ? 'Или покупке серых "дешевых" документов' : 'Немесе заңсыз "арзан" құжаттарды сатып алу'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                {risks.map((risk, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-700/50 flex items-start gap-3.5">
                    <div className="mt-0.5 shrink-0">{risk.icon}</div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{risk.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{risk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/60 text-xs text-rose-400 font-medium">
              ⚠️ {lang === 'ru' ? 'Штрафы за отсутствие ТР ТС в РК составляют до 1 500 000 ₸ с конфискацией' : 'ТР ТК жоқтығы үшін ҚР айыппұлдар тәркілеумен 1 500 000 ₸ дейін жетеді'}
            </div>
          </motion.div>

          {/* Right Column: VK-Sert Solution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-emerald-950/80 via-slate-900 to-emerald-900/50 border border-emerald-500/30 p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden"
          >
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-emerald-500/20">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-lg">
                  ✅
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-400">
                    {lang === 'ru' ? 'Безопасное решение от VK-Sert' : 'VK-Sert компаниясынан қауіпсіз шешім'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {lang === 'ru' ? '100% защита от штрафов и блокировок' : 'Айыппұлдар мен бұғаттаулардан 100% қорғау'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                {solutions.map((sol, idx) => (
                  <div key={idx} className="bg-slate-900/80 p-4 rounded-2xl border border-emerald-500/30 flex items-start gap-3.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5 stroke-[2.5]" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{sol.title}</h4>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{sol.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-emerald-300 font-medium">
                {lang === 'ru' ? 'Защитите свой бизнес прямо сейчас' : 'Бизнесіңізді дәл қазір қорғаңыз'}
              </span>
              <a
                href={getWhatsAppUrl(
                  lang === 'ru'
                    ? 'Здравствуйте! Хочу проверить свой товар и избежать рисков с документами.'
                    : 'Сәлеметсіз бе! Тауарымды тексеріп, құжаттардағы қауіптердің алдын алғым келеді.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-lg shadow-emerald-900/40 border border-emerald-600/50 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Проверить свой товар' : 'Тауарымды тексеру'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
