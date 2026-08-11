import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Phone, MessageSquare, Menu, X, Globe } from 'lucide-react';
import { Language } from '../types';
import { DISPLAY_PHONE, DEFAULT_WA_MESSAGE, getWhatsAppUrl } from '../data/content';
import { cn } from '../lib/utils';

interface HeaderProps {
  lang: Language;
  onLanguageToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onLanguageToggle }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: lang === 'ru' ? 'Услуги' : 'Қызметтер' },
    { href: '#workflow', label: lang === 'ru' ? 'Процесс' : 'Процесс' },
    { href: '#leadership', label: lang === 'ru' ? 'О руководителе' : 'Басшылық' },
    { href: '#audience', label: lang === 'ru' ? 'Кому помогаем' : 'Кімге көмектесеміз' },
    { href: '#articles', label: lang === 'ru' ? 'Статьи и Блог' : 'Мақалалар' },
    { href: '#faq', label: lang === 'ru' ? 'FAQ' : 'Сұрақтар' },
    { href: '#contacts', label: lang === 'ru' ? 'Контакты' : 'Байланыс' },
  ];

  const whatsappUrl = getWhatsAppUrl(DEFAULT_WA_MESSAGE[lang]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent border-none py-4'
      )}
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <motion.a 
            href="#" 
            className="flex items-center gap-3 group cursor-pointer bg-slate-900/50 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15 hover:border-white/30 transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="h-7 w-7 stroke-[2.3]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-white leading-none">
                VK<span className="text-emerald-400">-Sert</span>
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-300 mt-1">
                {lang === 'ru' ? 'Центр Сертификации' : 'Сертификаттау орталығы'}
              </span>
            </div>
          </motion.a>

          {/* Desktop Nav Links with Motion Pill */}
          <nav 
            className="hidden lg:flex items-center gap-1 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/15"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navLinks.map((link) => {
              const isHovered = hoveredNav === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredNav(link.href)}
                  className="relative px-3.5 py-1.5 text-xs font-black tracking-wide transition-colors z-10"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="header-nav-hover"
                      className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className={cn('transition-colors duration-200', isHovered ? 'text-black font-extrabold' : 'text-emerald-400')}>
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Header Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Phone button */}
            <motion.a
              href="tel:+77051354235"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 text-xs font-black text-emerald-400 bg-black/60 hover:bg-black hover:text-emerald-300 px-3.5 py-2 rounded-xl border border-white/20 shadow-sm backdrop-blur-md transition-all duration-200"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">{DISPLAY_PHONE}</span>
            </motion.a>

            {/* Language Switcher */}
            <motion.button
              onClick={onLanguageToggle}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-black text-emerald-400 bg-black/60 hover:bg-black hover:text-emerald-300 rounded-xl border border-white/20 shadow-sm backdrop-blur-md transition-all duration-200"
              title="Переключить язык (RU / KZ)"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">{lang.toUpperCase()}</span>
            </motion.button>

            {/* WhatsApp CTA Primary */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 text-xs font-black text-emerald-400 bg-black hover:bg-slate-900 rounded-xl shadow-lg shadow-black/30 border border-white/20 transition-all duration-200"
            >
              <MessageSquare className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400">{lang === 'ru' ? 'Написать в WhatsApp' : 'WhatsApp-қа жазу'}</span>
            </motion.a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <motion.button
              onClick={onLanguageToggle}
              whileTap={{ scale: 0.9 }}
              className="px-2.5 py-1 text-xs font-black text-emerald-400 bg-black/70 rounded-lg border border-white/30"
            >
              {lang.toUpperCase()}
            </motion.button>
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-xl text-emerald-400 bg-black/70 border border-white/20 shadow-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-emerald-400" /> : <Menu className="h-6 w-6 text-emerald-400" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b-2 border-black px-4 pt-4 pb-6 space-y-4 shadow-2xl mt-3"
          >
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-black text-black hover:bg-black hover:text-white px-3 py-2.5 rounded-xl border border-transparent hover:border-black transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="tel:+77051354235"
                className="flex items-center justify-center gap-2 py-3 text-sm font-black text-black bg-slate-100 rounded-xl border border-black/20"
              >
                <Phone className="h-4 w-4 text-black" />
                <span>{DISPLAY_PHONE}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 text-sm font-black text-white bg-black hover:bg-slate-900 rounded-xl shadow-md"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Консультация в WhatsApp' : 'WhatsApp консультациясы'}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
