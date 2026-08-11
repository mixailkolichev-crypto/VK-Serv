import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Search, Clock, Calendar, Tag, ArrowRight, X, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Language, Article } from '../types';
import { ARTICLES_DATA, getWhatsAppUrl } from '../data/content';

interface ArticlesSectionProps {
  lang: Language;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const categories = [
    { id: 'all', name: { ru: 'Все статьи', kz: 'Барлық мақалалар' } },
    { id: 'marketplaces', name: { ru: 'Маркетплейсы', kz: 'Маркетплейстер' } },
    { id: 'tptc', name: { ru: 'ТР ТС / ЕАЭС', kz: 'ТР ТК / ЕАЭО' } },
    { id: 'import', name: { ru: 'Импорт и Таможня', kz: 'Импорт және Кеден' } },
    { id: 'cosmetics', name: { ru: 'Косметика и Санэпид', kz: 'Косметика' } },
    { id: 'tenders', name: { ru: 'Тендеры и Бизнес', kz: 'Тендерлер' } },
  ];

  const filteredArticles = ARTICLES_DATA.filter((art) => {
    const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
    const title = art.title[lang].toLowerCase();
    const excerpt = art.excerpt[lang].toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || title.includes(query) || excerpt.includes(query);
    return matchesCat && matchesSearch;
  });

  return (
    <section id="articles" className="py-20 bg-slate-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{lang === 'ru' ? 'БЛОГ И ЭКСПЕРТНЫЕ СТАТЬИ' : 'БЛОГ ЖӘНЕ САРАПШЫЛЫҚ МАҚАЛАЛАР'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'ru' ? 'Всё о сертификации и таможне в Казахстане' : 'Қазақстандағы сертификаттау және кеден туралы барлығы'}
          </h2>
          <p className="text-slate-600 text-base">
            {lang === 'ru'
              ? 'Практические руководства, разборы законов и советы экспертов для бизнеса.'
              : 'Бизнеске арналған практикалық нұсқаулықтар, заңдарды талдау және сарапшылардың кеңестері.'}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.name[lang]}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[240px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ru' ? 'Поиск по статьям...' : 'Мақалалар бойынша іздеу...'}
              className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600"
            />
          </div>

        </div>

        {/* Articles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art, idx) => (
            <motion.article
              key={art.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl hover:border-emerald-600 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Meta Row */}
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold border border-emerald-300">
                    {art.categoryName[lang]}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {art.readTime[lang]}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors line-clamp-2">
                  {art.title[lang]}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {art.excerpt[lang]}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {art.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {art.date}
                </span>

                <button
                  onClick={() => setActiveArticle(art)}
                  className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 py-1"
                >
                  <span>{lang === 'ru' ? 'Читать полностью' : 'Толық оқу'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            {lang === 'ru' ? 'Ничего не найдено по вашему запросу.' : 'Сұрауыңыз бойынша ештеңе табылмады.'}
          </div>
        )}

      </div>

      {/* Full Article Modal Reader */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto my-8"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                
                {/* Modal Header Meta */}
                <div className="space-y-2 pr-8">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-emerald-800 text-white font-bold">
                      {activeArticle.categoryName[lang]}
                    </span>
                    <span className="text-slate-400">• {activeArticle.readTime[lang]}</span>
                    <span className="text-slate-400">• {activeArticle.date}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {activeArticle.title[lang]}
                  </h2>
                </div>

                {/* Introduction */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                  {activeArticle.fullContent[lang].introduction}
                </div>

                {/* Key takeaways bullet points */}
                <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200/80 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    {lang === 'ru' ? 'Главные выводы:' : 'Негізгі қорытындылар:'}
                  </h4>
                  {activeArticle.fullContent[lang].keyPoints.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                      <CheckCircle2 className="h-4 w-4 text-emerald-800 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                {/* Sections */}
                <div className="space-y-6 pt-2">
                  {activeArticle.fullContent[lang].sections.map((sec, idx) => (
                    <div key={idx} className="space-y-2">
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {sec.heading}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {sec.body}
                      </p>
                      {sec.callout && (
                        <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200/80 text-xs font-semibold text-amber-900">
                          {sec.callout}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {lang === 'ru' ? 'Резюме эксперта:' : 'Сарапшының түйіні:'}
                  </h4>
                  <p className="text-sm font-bold text-slate-900">
                    {activeArticle.fullContent[lang].summary}
                  </p>
                </div>

                {/* Direct Article CTA */}
                <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div>
                    <p className="text-sm font-bold">
                      {lang === 'ru' ? 'Остались вопросы по этой теме?' : 'Осы тақырып бойынша сұрақтарыңыз бар ма?'}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {lang === 'ru' ? 'Задайте вопрос напрямую эксперту VK-Sert' : 'Сұрақты тікелей VK-Sert сарапшысына қойыңыз'}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl(`Здравствуйте! Я прочитал статью "${activeArticle.title[lang]}" и хочу проконсультироваться.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Задать вопрос в WhatsApp' : 'WhatsApp-та сұрақ қою'}</span>
                  </a>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
