/*
 * From Uiverse.io by Spacious74 - https://uiverse.io/Spacious74/moody-owl-18
 * MIT License, Copyright (c) Spacious74 (VishalS)
 */
import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

type ProjectFilterKey = 'all' | 'full-stack' | 'static';

const FULL_STACK_IDS = new Set([
  'craft-beer-festival-2026',
  'nagabalm-management-system'
]);

const STATIC_WEBSITE_IDS = new Set([
  'weather-application',
  'interior-design-website',
  'furniture-company',
  'beauty-salon-website'
]);

interface ShowcaseProjectsRowProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onViewAllProjects?: () => void;
}

interface UiverseMoodyCardWrapperProps {
  children: React.ReactNode;
}

const UiverseMoodyCardWrapper: React.FC<UiverseMoodyCardWrapperProps> = ({ children }) => (
  <div className="uiverse-moody-owl-outer group flex flex-col h-full">
    <div className="uiverse-moody-owl-card">
      <div className="uiverse-moody-owl-ray" />
      <div className="relative z-15 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  </div>
);

export const ShowcaseProjectsRow: React.FC<ShowcaseProjectsRowProps> = ({
  projects
}) => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');

  // All 6 real featured projects (01: Craft Beer Festival 2026, 02: Nagabalm Management System, 03: Weather Application, 04: Interior Design Website, 05: Furniture Company, 06: Beauty Salon Website)
  const realProjects = projects.slice(0, 6);

  const displayProjects = realProjects.filter((project) => {
    if (activeFilter === 'full-stack') return FULL_STACK_IDS.has(project.id);
    if (activeFilter === 'static') return STATIC_WEBSITE_IDS.has(project.id);
    return true;
  });

  const filterTabs: {
    key: ProjectFilterKey;
    labelEn: string;
    mobileLabelEn: string;
    labelKm: string;
    count: number;
  }[] = [
    {
      key: 'all',
      labelEn: 'ALL PROJECTS',
      mobileLabelEn: 'ALL',
      labelKm: 'ទាំងអស់',
      count: realProjects.length
    },
    {
      key: 'full-stack',
      labelEn: 'FULL-STACK',
      mobileLabelEn: 'FULL-STACK',
      labelKm: 'FULL-STACK',
      count: realProjects.filter((p) => FULL_STACK_IDS.has(p.id)).length
    },
    {
      key: 'static',
      labelEn: 'STATIC WEBSITE',
      mobileLabelEn: 'STATIC',
      labelKm: 'STATIC',
      count: realProjects.filter((p) => STATIC_WEBSITE_IDS.has(p.id)).length
    }
  ];

  return (
    <div className="w-full select-none">
      {/* =========================================================================
          1. SECTION HEADER BANNER (Matches "ABOUT ME" Display Header Style)
         ========================================================================= */}
      <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 px-1 sm:px-2 mb-5 sm:mb-8">
        <h2
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
          className={`${
            lang === 'km'
              ? 'text-[30px] sm:text-[46px] lg:text-[56px] leading-[1.45]'
              : 'text-[40px] sm:text-[68px] lg:text-[84px] leading-[0.9]'
          } font-black tracking-[0.01em] text-[#0b1528] uppercase`}
        >
          {t('FEATURED PROJECTS', 'គម្រោងសំខាន់ៗ')}
        </h2>

        <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
          <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#136f82] uppercase">
            {t('SELECTED ENGINEERING WORKS', 'ស្នាដៃអភិវឌ្ឍន៍កម្មវិធី')}
          </span>
          <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-slate-500 uppercase mt-0.5">
            {t('WEB · MOBILE & FULL-STACK SYSTEMS', 'គេហទំព័រ · ទូរស័ព្ទ និងប្រព័ន្ធគ្រប់គ្រង')}
          </span>
        </div>
      </div>

      {/* =========================================================================
          2. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
         ========================================================================= */}
      <div className="relative w-full px-3 sm:px-8 lg:px-10 py-8 sm:py-10">
        {/* 4 Corner Reticle L-Brackets */}
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />

        {/* =====================================================================
            2.5. CHAMFERED PROJECT FILTER TABS (ALL / FULL-STACK / STATIC WEBSITE)
           ===================================================================== */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 mb-6 sm:mb-8 border-b border-slate-300/80">
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2.5 w-full sm:w-auto">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-2 sm:px-4 py-2 font-mono text-[10px] sm:text-xs font-bold tracking-[0.04em] sm:tracking-[0.12em] uppercase inline-flex items-center justify-center space-x-1.5 sm:space-x-2 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0b1528] text-[#facc15] shadow-[0_8px_20px_rgba(11,21,40,0.18)]'
                      : 'bg-white/85 hover:bg-[#136f82] text-[#0b1528] hover:text-white border border-slate-300'
                  }`}
                  style={{
                    clipPath:
                      'polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px)'
                  }}
                >
                  <span className="sm:hidden">{t(tab.mobileLabelEn, tab.labelKm)}</span>
                  <span className="hidden sm:inline">{t(tab.labelEn, tab.labelKm)}</span>
                  <span
                    className={`px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[10px] leading-none shrink-0 ${
                      isActive
                        ? 'bg-[#facc15] text-[#0b1528]'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    0{tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-slate-500 uppercase">
            {t(
              `SHOWING 0${displayProjects.length} / 0${realProjects.length} PROJECTS`,
              `បង្ហាញ 0${displayProjects.length} / 0${realProjects.length} គម្រោង`
            )}
          </span>
        </div>

        {/* =====================================================================
            3. STRICT 2-CARDS-PER-ROW (grid-cols-1 md:grid-cols-2) GRID
           ===================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {displayProjects.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const isLiveExternal =
              project.demoUrl && !project.demoUrl.includes('example.');
            const isFullStack = FULL_STACK_IDS.has(project.id);
            const badgeLabel = isFullStack
              ? t('FULL-STACK', 'ប្រព័ន្ធ FULL-STACK')
              : t('STATIC WEBSITE', 'គេហទំព័រ STATIC');

            return (
              <UiverseMoodyCardWrapper key={project.id}>
                {/* TOP PART: Header Meta + Compact Preview Window + Title + Description */}
                <div>
                  {/* Row 1: Number Index & Category Pill */}
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#136f82]">
                      {indexLabel} // {project.year}
                    </span>

                    <span
                      className="px-2.5 py-0.5 bg-[#facc15] text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.12em] uppercase shadow-2xs"
                      style={{
                        clipPath:
                          'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                      }}
                    >
                      {badgeLabel}
                    </span>
                  </div>

                  {/* Row 2: Compact Project Visual Preview (Light Runs ONLY when Hovering the Image Box) */}
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-image-hover-box block relative w-full p-[2px] bg-slate-300/90 overflow-hidden mb-3.5 cursor-pointer group/img shadow-[0_14px_30px_-12px_rgba(11,21,40,0.12)]"
                    style={{
                      clipPath:
                        'polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)'
                    }}
                  >
                    {/* Animated Traveling Light Beam Around Image Border on Image Hover */}
                    <div className="project-image-border-glow" />

                    <div
                      className="relative z-10 w-full h-[235px] sm:h-[265px] lg:h-[285px] overflow-hidden bg-slate-100"
                      style={{
                        clipPath:
                          'polygon(16.5px 0, 100% 0, 100% calc(100% - 16.5px), calc(100% - 16.5px) 100%, 0 100%, 0 16.5px)'
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover/img:scale-[1.035] group-hover/img:brightness-105 transition-all duration-[1400ms] ease-out block"
                      />

                      {/* Slow Silky Light Sweep Across the Image on Image Hover */}
                      <div className="project-image-light-sweep" />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-35 group-hover/img:opacity-10 transition-opacity duration-700" />

                      {/* Live Badge if real live URL */}
                      {isLiveExternal && (
                        <span
                          className="absolute top-2.5 right-2.5 z-20 px-2.5 py-1 bg-[#facc15] group-hover/img:bg-white text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.1em] uppercase flex items-center space-x-1 shadow-md transition-colors"
                          style={{
                            clipPath:
                              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                          }}
                        >
                          <span>LIVE SITE</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </a>

                  {/* Row 3: Clean Bold Condensed Title */}
                  <h3
                    style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
                    className="uiverse-moody-owl-text text-[28px] sm:text-[32px] tracking-[0.02em] leading-[1.0] uppercase mb-1.5"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#136f82] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h3>

                  {/* Row 4: Clean 2-Line Description */}
                  <p className="text-[13.5px] text-slate-600 leading-[1.55] line-clamp-2 mb-3.5">
                    {project.subtitle || project.description}
                  </p>
                </div>

                {/* BOTTOM PART: Live Demo Action Button Only */}
                <div className="pt-3 border-t border-slate-200/90">
                  <div className="flex items-center justify-start">
                    {isLiveExternal && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn bg-[#136f82] hover:bg-[#0e5a6a] text-white font-mono text-[11px] font-semibold tracking-[0.12em] uppercase px-5 py-2.5 inline-flex items-center space-x-2 transition-colors cursor-pointer"
                        style={{
                          clipPath:
                            'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)'
                        }}
                      >
                        <span>{t('LIVE DEMO', 'មើលគេហទំព័រផ្ទាល់')}</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </UiverseMoodyCardWrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
};
