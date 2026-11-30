import React, { useState, useEffect, useRef } from 'react';
import { TIMELINE } from '../data/timeline';
import { GraduationCap, Briefcase, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const TIMELINE_KM = [
  {
    year: 'ឧសភា 2026 — បច្ចុប្បន្ន',
    title: 'អ្នកអភិវឌ្ឍន៍កម្មវិធីកុំព្យូទ័រ និងទូរស័ព្ទ',
    institution: 'ក្រុមហ៊ុន IApparel International Group · ពេញម៉ោង',
    type: 'បទពិសោធន៍ការងារ',
    description:
      'បង្កើត និងថែទាំប្រព័ន្ធកម្មវិធីកុំព្យូទ័រ និងទូរស័ព្ទដោយប្រើ PHP, Laravel និងបច្ចេកវិទ្យាទំនើបៗ ដើម្បីពង្រឹងប្រតិបត្តិការអាជីវកម្មផ្ទៃក្នុង សម្រួលលំហូរការងារប្រចាំថ្ងៃ និងគាំទ្រការបណ្តុះបណ្តាលអ្នកប្រើប្រាស់។',
    tags: ['PHP', 'LARAVEL', 'MOBILE APPS', 'UI/UX (FIGMA)', 'WORKFLOWS'],
    color: '#136f82'
  },
  {
    year: 'កក្កដា 2025 — សីហា 2025',
    title: 'អ្នកអភិវឌ្ឍន៍កម្មវិធីឯករាជ្យ & Scrum Master',
    institution: 'សាលា Mother Care · គម្រោងឯករាជ្យ',
    type: 'បទពិសោធន៍ការងារ',
    description:
      'បានអភិវឌ្ឍគេហទំព័រ Full-Stack ដោយប្រើ Strapi.js សម្រាប់ Backend, React សម្រាប់ Frontend និង PostgreSQL សម្រាប់ទិន្នន័យ ព្រមទាំងដើរតួជា Scrum Master គ្រប់គ្រងគម្រោង និងដាក់ឱ្យដំណើរការប្រព័ន្ធទាំងមូល។',
    tags: ['REACT.JS', 'STRAPI.JS', 'POSTGRESQL', 'REST API', 'SCRUM MASTER'],
    color: '#136f82'
  },
  {
    year: '2024 — បច្ចុប្បន្ន',
    title: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងប្រព័ន្ធឌីជីថល Full-Stack',
    institution: 'គម្រោងអតិថិជន និងការប្រកួត Hackathon · កម្ពុជា',
    type: 'គម្រោង',
    description:
      'រចនា និងអភិវឌ្ឍគេហទំព័រទំនើប ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ CRUD (Nagabalm Management System) កម្មវិធីបោះឆ្នោតព្រឹត្តិការណ៍ផ្ទាល់ (Craft Beer Festival 2026) និងប្រព័ន្ធឌីជីថលសម្រាប់សាលារៀន និងអាជីវកម្ម។',
    tags: ['REACT & TYPESCRIPT', 'FULL-STACK CRUD', 'POSTGRESQL', 'VERCEL'],
    color: '#136f82'
  }
];

export const ExperienceTimeline: React.FC = () => {
  const { lang, t } = useLanguage();
  const displayTimeline = lang === 'km' ? TIMELINE_KM : TIMELINE;
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState<boolean>(false);

  // Trigger left-to-right & right-to-left light curtain reveal whenever the Experience timeline enters the viewport
  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh * 0.88 && rect.bottom > 80) {
        setIsInView(true);
      } else if (rect.top >= vh || rect.bottom <= 0) {
        setIsInView(false);
      }
    };

    checkVisible();
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    };
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Education':
        return <GraduationCap className="w-3.5 h-3.5 stroke-[2.3]" />;
      case 'Experience':
        return <Briefcase className="w-3.5 h-3.5 stroke-[2.3]" />;
      default:
        return <Code2 className="w-3.5 h-3.5 stroke-[2.3]" />;
    }
  };

  return (
    <section
      id="journey"
      className="relative w-full bg-[#f4f7f8] text-[#0b1528] border-b border-slate-200/90 px-6 sm:px-12 lg:px-16 py-16 sm:py-24 overflow-hidden select-none"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      {/* =========================================================================
          1. TOPOGRAPHIC CONTOUR WAVE LINES IN BACKGROUND CORNERS
         ========================================================================= */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-75"
      >
        <path d="M -40 200 C 80 160, 160 80, 210 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M -40 295 C 120 235, 230 120, 300 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1180 -30 C 1220 120, 1330 220, 1480 260" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1100 -30 C 1155 170, 1295 290, 1480 345" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1480 600 C 1345 660, 1255 775, 1215 930" stroke="#dce5e7" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        {/* =======================================================================
            2. TOP SECTION HEADER BANNER (Matches ABOUT ME / SKILLS / PROJECTS)
           ======================================================================= */}
        <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 px-1 sm:px-2 mb-5 sm:mb-8">
          <h2
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
            className={`${
              lang === 'km'
                ? 'text-[30px] sm:text-[46px] lg:text-[56px] leading-[1.45]'
                : 'text-[40px] sm:text-[68px] lg:text-[84px] leading-[0.9]'
            } font-black tracking-[0.01em] text-[#0b1528] uppercase`}
          >
            {t('EXPERIENCE & JOURNEY', 'បទពិសោធន៍ការងារ')}
          </h2>

          <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#136f82] uppercase">
              {t('CAREER TIMELINE', 'ដំណើរអាជីពការងារ')}
            </span>
            <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-slate-500 uppercase mt-0.5">
              {t(`${TIMELINE.length} KEY MILESTONES`, `${TIMELINE.length} ដំណាក់កាលសំខាន់ៗ`)}
            </span>
          </div>
        </div>

        {/* =======================================================================
            3. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
           ======================================================================= */}
        <div className="relative w-full px-3 sm:px-8 lg:px-12 py-10 sm:py-12">
          {/* 4 Corner Reticle L-Brackets */}
          <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />

          {/* =====================================================================
              4. CENTER SPINE TIMELINE WITH ALTERNATING LEFT & RIGHT CARDS
             ===================================================================== */}
          <div ref={timelineRef} className="relative">
            {/* Vertical Spine Line (Left on Mobile, Exact Center on Desktop) */}
            <div
              className="absolute left-4 lg:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#136f82] via-slate-300 to-[#136f82] pointer-events-none"
              aria-hidden="true"
            />

            {/* Top & Bottom Spine Terminal Caps */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#136f82]"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#136f82]"
              aria-hidden="true"
            />

            <div className="space-y-10 lg:space-y-12">
              {displayTimeline.map((item, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                const isLeft = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className="relative flex flex-col lg:flex-row items-start lg:items-center w-full group"
                  >
                    {/* CENTER NODE BADGE ON THE SPINE LINE */}
                    <div className="absolute left-4 lg:left-1/2 top-8 lg:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                      <div
                        className="w-8 h-8 bg-[#0b1528] group-hover:bg-[#136f82] text-[#facc15] border-2 border-[#f4f7f8] shadow-md flex items-center justify-center font-mono text-[11px] font-bold transition-colors duration-300"
                        style={{
                          clipPath:
                            'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
                        }}
                      >
                        {indexLabel}
                      </div>
                    </div>

                    {/* Horizontal Connector Branch from Center Line to Card (Desktop) */}
                    <div
                      className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[1.5px] w-10 bg-slate-300 group-hover:bg-[#136f82] transition-colors duration-300 z-10 ${
                        isLeft ? 'right-1/2 mr-4' : 'left-1/2 ml-4'
                      }`}
                      aria-hidden="true"
                    />

                    {/* CARD COLUMN (Alternates Left / Right of Center Line on Desktop) */}
                    <div
                      className={`w-full pl-12 lg:pl-0 lg:w-1/2 ${
                        isLeft ? 'lg:pr-12 lg:mr-auto' : 'lg:pl-12 lg:ml-auto'
                      }`}
                    >
                      <div
                        className="experience-card-hover-box relative flex flex-col p-[1.5px] bg-slate-300 group-hover:bg-[#136f82] transition-colors duration-300 shadow-[0_18px_38px_-14px_rgba(11,21,40,0.08)] overflow-hidden"
                        style={{
                          clipPath:
                            'polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)'
                        }}
                      >
                        <div
                          className="experience-card-gpu-container relative flex-1 flex flex-col justify-between bg-white/95 backdrop-blur-md p-6 sm:p-7 overflow-hidden"
                          style={{
                            clipPath:
                              'polygon(21px 0, 100% 0, 100% calc(100% - 21px), calc(100% - 21px) 100%, 0 100%, 0 21px)'
                          }}
                        >
                          {/* Hover Light Sweep: Left-to-Right for Left Cards, Right-to-Left for Right Cards */}
                          <div
                            className={
                              isLeft
                                ? 'experience-hover-sweep-ltr'
                                : 'experience-hover-sweep-rtl'
                            }
                            aria-hidden="true"
                          />

                          {/* Scroll-Reveal Light Curtain: Left-to-Right on Left Cards, Right-to-Left on Right Cards */}
                          <div
                            className={`${
                              isLeft
                                ? 'experience-shutter-curtain-ltr'
                                : 'experience-shutter-curtain-rtl'
                            } ${isInView ? 'is-open' : ''}`}
                            style={{ transitionDelay: isInView ? `${idx * 200}ms` : '0ms' }}
                            aria-hidden="true"
                          >
                            <div
                              className={
                                isLeft
                                  ? 'experience-shutter-beam-ltr'
                                  : 'experience-shutter-beam-rtl'
                              }
                            />
                          </div>

                          <div>
                            {/* Top Meta Row: Date Range | Chamfered Type Ribbon */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-200/90">
                              <div className="flex items-center space-x-2">
                                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#136f82]">
                                  {indexLabel}
                                </span>
                                <span className="text-slate-300">//</span>
                                <span className="font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
                                  {item.year}
                                </span>
                              </div>

                              {/* Chamfered Gold Badge */}
                              <span
                                className="px-3 py-1 bg-[#facc15] text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.12em] uppercase inline-flex items-center space-x-1.5 shadow-2xs"
                                style={{
                                  clipPath:
                                    'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                                }}
                              >
                                {getTypeIcon(item.type)}
                                <span>{item.type}</span>
                              </span>
                            </div>

                            {/* Institution / Organization Overline */}
                            <div className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.13em] text-[#136f82] uppercase mb-1.5">
                              {item.institution}
                            </div>

                            {/* Role / Degree Headline (Bebas Neue / Bayon) */}
                            <h3
                              style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
                              className={`${
                                lang === 'km'
                                  ? 'text-[21px] sm:text-[25px] leading-[1.55]'
                                  : 'text-[28px] sm:text-[34px] leading-[1.02]'
                              } font-black tracking-[0.02em] text-[#0b1528] group-hover:text-[#136f82] transition-colors uppercase mb-2.5`}
                            >
                              {item.title}
                            </h3>

                            {/* Clean Narrative Description */}
                            <p className="text-[14px] sm:text-[14.5px] text-slate-600 leading-[1.65] font-normal mb-5">
                              {item.description}
                            </p>
                          </div>

                          {/* Bottom Hairline + Sharp Outlined Technical Tags */}
                          <div className="pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                            {item.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="border border-slate-300 bg-[#f8fafb] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-slate-600 uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
