/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language } from './types';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { StatsCounter } from './components/StatsCounter';
import { LeadershipSection } from './components/LeadershipSection';
import { RisksAndSolutions } from './components/RisksAndSolutions';
import { WorkflowSection } from './components/WorkflowSection';
import { AudienceSection } from './components/AudienceSection';
import { ArticlesSection } from './components/ArticlesSection';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { RegistryCheckWidget } from './components/RegistryCheckWidget';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  const [lang, setLang] = useState<Language>('ru');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ru' ? 'kz' : 'ru'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-800 selection:text-white relative">
      {/* Dynamic Framer Motion Custom Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Header
        lang={lang}
        onLanguageToggle={toggleLanguage}
      />

      {/* Hero Section */}
      <main>
        <Hero
          lang={lang}
        />

        {/* Key Services Grid */}
        <ServicesGrid lang={lang} />

        {/* Live Counter Statistics Bar */}
        <StatsCounter lang={lang} />

        {/* Leadership Section ("О руководителе") */}
        <LeadershipSection lang={lang} />

        {/* Comparison & Pain Points ("Знакомые ситуации? / Риски") */}
        <RisksAndSolutions lang={lang} />

        {/* Interactive 5-Step Workflow ("Процесс работы") */}
        <WorkflowSection lang={lang} />

        {/* Target Audience Cards ("Кому мы помогаем") */}
        <AudienceSection lang={lang} />

        {/* Dedicated Articles Section ("Блог и статьи о сертификации") */}
        <ArticlesSection lang={lang} />

        {/* Testimonials & Interactive FAQ */}
        <TestimonialsFAQ lang={lang} />

        {/* Registry Check Widget */}
        <RegistryCheckWidget lang={lang} />
      </main>

      {/* Footer CTA & Contacts */}
      <FooterCTA lang={lang} />
    </div>
  );
}
