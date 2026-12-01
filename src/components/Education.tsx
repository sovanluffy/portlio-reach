import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface EducationEntry {
  id: string;
  title: string;
  institution?: string;
  year: string;
  bullets?: string[];
}

interface EducationPhotoSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

const EDUCATION_PHOTO_SLIDES: EducationPhotoSlide[] = [
  {
    id: '01',
    src: '/pse-wmad-team.jpg',
    alt: "PSE - Pour un Sourire d'Enfant WMAD Skills Tree Cohort",
    label: 'WMAD COHORT · SKILLS TREE',
    objectPosition: 'center center'
  },
  {
    id: '02',
    src: '/pse-edu-slide-2.jpg',
    alt: "PSE - Pour un Sourire d'Enfant English Speaking Day Cohort",
    label: 'PSE INSTITUTE · ENGLISH SPEAKING DAY',
    objectPosition: 'center 45%'
  },
  {
    id: '03',
    src: '/pse-edu-slide-3.jpg',
    alt: 'PSE Institute Campus Life & Classmates',
    label: 'PSE CAMPUS · STUDENT LIFE',
    objectPosition: 'center 42%'
  },
  {
    id: '04',
    src: '/pse-edu-slide-4.jpg',
    alt: 'Real-World Client Project Delivery & Certificate Presentation',
    label: 'PROJECT DELIVERY · TEAM SHOWCASE',
    objectPosition: 'center 45%'
  },
  {
    id: '05',
    src: '/pse-edu-slide-5.jpg',
    alt: 'PSE WMAD Full Cohort & Mentors on Campus Field',
    label: 'WMAD FULL COHORT · CAMPUS FIELD',
    objectPosition: 'center 52%'
  }
];

const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: '01',
    title: 'Web & App Development',
    institution: 'School of Business – PSE Institute',
    year: '2024 - 2026',
    bullets: [
      'Install and configure the work environment',
      'Create user interface mockups',
      'Develop static user interfaces',
      'Develop dynamic components of user interfaces',
      'Set up a relational database',
      'Develop SQL and NoSQL data access components',
      'Develop server side business components',
      'Document the deployment of a dynamic web'
    ]
  },
  {
    id: '02',
    title: 'Foundation Studies Division at PSE-Institute',
    institution: "Pour un Sourire d'Enfant",
    year: '2024'
  },
  {
    id: '03',
    title: 'Grade 12 at Hun Sen Damber High School',
    year: '2023'
  }
];

const EDUCATION_TIMELINE_KM: EducationEntry[] = [
  {
    id: '01',
    title: 'ការអភិវឌ្ឍគេហទំព័រ និងកម្មវិធីទូរស័ព្ទ (Web & App Development)',
    institution: 'សាលាពាណិជ្ជកម្ម – វិទ្យាស្ថាន PSE (PSE Institute)',
    year: '2024 - 2026',
    bullets: [
      'ដំឡើង និងកំណត់រចនាសម្ព័ន្ធបរិស្ថានការងារ (Work Environment)',
      'បង្កើតគំរូរចនាផ្ទៃប្រើប្រាស់ (User Interface Mockups)',
      'អភិវឌ្ឍផ្ទៃប្រើប្រាស់គេហទំព័រ (Static User Interfaces)',
      'អភិវឌ្ឍសមាសធាតុផ្ទៃប្រើប្រាស់បែបឌីណាមិក (Dynamic UI Components)',
      'រៀបចំ និងគ្រប់គ្រងប្រព័ន្ធទិន្នន័យ (Relational Database)',
      'អភិវឌ្ឍសមាសធាតុភ្ជាប់ទិន្នន័យ SQL និង NoSQL',
      'អភិវឌ្ឍមុខងារ និងប្រព័ន្ធ Server-Side (Backend Components)',
      'រៀបចំឯកសារ និងដាក់ឱ្យដំណើរការគេហទំព័រផ្លូវការ (Deployment)'
    ]
  },
  {
    id: '02',
    title: 'កម្មវិធីសិក្សាថ្នាក់មូលដ្ឋាននៅវិទ្យាស្ថាន PSE',
    institution: "អង្គការដើម្បីស្នាមញញឹមនៃកុមារ (Pour un Sourire d'Enfant)",
    year: '2024'
  },
  {
    id: '03',
    title: 'មធ្យមសិក្សាទុតិយភូមិ (ថ្នាក់ទី ១២) នៅវិទ្យាល័យ ហ៊ុន សែន តំបែរ',
    year: '2023'
  }
];

const AUTO_SLIDE_INTERVAL_MS = 4200;
const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Education: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<number>(0);
  const { lang, t } = useLanguage();
  const timelineItems = lang === 'km' ? EDUCATION_TIMELINE_KM : EDUCATION_TIMELINE;

  // Continuously auto-advance the education photo slider every 4.2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % EDUCATION_PHOTO_SLIDES.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activePhoto]);

  return (
    <section
      id="education"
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
        <path d="M -40 210 C 75 170, 155 85, 205 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M -40 305 C 115 245, 225 125, 295 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1180 -30 C 1220 120, 1330 220, 1480 260" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1100 -30 C 1155 170, 1295 290, 1480 345" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1480 590 C 1345 650, 1255 770, 1215 930" stroke="#dce5e7" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        {/* =======================================================================
            2. TOP SECTION HEADER BANNER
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
            {t('EDUCATION', 'ការអប់រំ')}
          </h2>

          <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#136f82] uppercase">
              {t('ACADEMIC & VOCATIONAL TRAINING', 'ការបណ្តុះបណ្តាលចំណេះដឹង និងជំនាញបច្ចេកទេស')}
            </span>
            <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-slate-500 uppercase mt-0.5">
              {t("PSE · POUR UN SOURIRE D'ENFANT", 'វិទ្យាស្ថាន PSE · ដើម្បីស្នាមញញឹមនៃកុមារ')}
            </span>
          </div>
        </div>

        {/* =======================================================================
            3. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
           ======================================================================= */}
        <div className="relative w-full px-3 sm:px-8 lg:px-12 py-8 sm:py-10">
          {/* 4 Corner Reticle L-Brackets */}
          <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />

          {/* =====================================================================
              4. TOP INSTITUTION SPOTLIGHT BANNER WITH AUTO-RUNNING PHOTO SLIDER
             ===================================================================== */}
          <div
            className="w-full p-[1.5px] bg-slate-300 shadow-[0_18px_40px_-15px_rgba(11,21,40,0.08)] mb-8"
            style={{
              clipPath:
                'polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)'
            }}
          >
            <div
              className="w-full bg-white/95 backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
              style={{
                clipPath:
                  'polygon(21px 0, 100% 0, 100% calc(100% - 21px), calc(100% - 21px) 100%, 0 100%, 0 21px)'
              }}
            >
              {/* Left 5 Cols: Auto-Running 5-Photo Slider with Clean Opacity Crossfade (No Zoom-Out!) */}
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[300px] overflow-hidden bg-[#f8fafb]">
                {EDUCATION_PHOTO_SLIDES.map((slide, idx) => {
                  const isActive = activePhoto === idx;
                  return (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        style={{ objectPosition: slide.objectPosition || 'center center' }}
                        className="w-full h-full object-cover block select-none"
                      />
                    </div>
                  );
                })}

                <div className="absolute inset-0 z-15 bg-gradient-to-t from-[#0b1528]/60 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay: Dynamic Slide Label + Animated Auto-Slide Yellow Progress Dots */}
                <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between gap-2 text-white">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase bg-[#0b1528]/80 backdrop-blur-xs px-2.5 py-1 border border-white/20 truncate">
                    {EDUCATION_PHOTO_SLIDES[activePhoto].label}
                  </span>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    {EDUCATION_PHOTO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActivePhoto(idx)}
                        className={`relative overflow-hidden transition-all duration-300 rounded-full cursor-pointer shadow-xs ${
                          activePhoto === idx
                            ? 'w-7 h-2 bg-white/40 backdrop-blur-xs'
                            : 'w-2 h-2 bg-white/75 hover:bg-white'
                        }`}
                        aria-label={`Education photo ${slide.id}`}
                      >
                        {activePhoto === idx && (
                          <motion.span
                            key={`edu-progress-${activePhoto}`}
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{
                              duration: AUTO_SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear'
                            }}
                            className="absolute inset-y-0 left-0 bg-[#facc15] rounded-full shadow-[0_0_8px_#facc15]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Institution Header, Official PSE Logo & Key Summary Metrics */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#136f82] uppercase">
                      INSTITUTION SPOTLIGHT · {EDUCATION_PHOTO_SLIDES[activePhoto].id} / 0{EDUCATION_PHOTO_SLIDES.length}
                    </span>
                    <span
                      className="px-3 py-1 bg-[#facc15] text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.12em] uppercase inline-flex items-center space-x-1.5"
                      style={{
                        clipPath:
                          'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                      }}
                    >
                      <GraduationCap className="w-3.5 h-3.5 stroke-[2.3]" />
                      <span>2024 — 2026</span>
                    </span>
                  </div>

                  {/* Official PSE Logo + Title Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-3.5">
                    <div className="inline-flex items-center justify-center bg-white border border-slate-200/95 px-3 py-1.5 shadow-2xs shrink-0 self-start">
                      <img
                        src="/pse-logo-official.png"
                        alt="PSE - Pour un Sourire d'Enfant Official Logo"
                        className="h-11 sm:h-13 w-auto object-contain block select-none"
                      />
                    </div>

                    <h3
                      style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                      className="text-[34px] sm:text-[44px] font-black tracking-[0.015em] leading-[0.96] text-[#0b1528] uppercase"
                    >
                      PSE · POUR UN SOURIRE D&apos;ENFANT
                    </h3>
                  </div>

                  <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-[1.66] font-normal">
                    {t(
                      'Focused on learning frontend and backend web development, building real projects, collaborating in agile teams, and developing practical hands-on engineering skills toward becoming a full-stack and mobile developer.',
                      'ផ្តោតលើការសិក្សាផ្នែកអភិវឌ្ឍន៍គេហទំព័រ និងកម្មវិធីទូរស័ព្ទ (Frontend & Backend) ការបង្កើតគម្រោងជាក់ស្តែង ការសហការជាក្រុមតាមបែប Agile និងការពង្រឹងជំនាញបច្ចេកទេសឆ្ពោះទៅជាអ្នកអភិវឌ្ឍន៍ Full-Stack និង Mobile។'
                    )}
                  </p>
                </div>

                {/* 3-Column Metadata Hairline Bar (Full Text Visible — No Truncation) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-5 mt-6 border-t border-slate-200/90">
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                      {t('SCHOOL', 'សាលា')}
                    </div>
                    <div className="text-[13px] sm:text-[14px] font-semibold text-[#0b1528] mt-0.5 leading-snug">
                      {t('PSE Institute (WMAD)', 'វិទ្យាស្ថាន PSE (WMAD)')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                      {t('CREDENTIALS', 'សញ្ញាបត្រ')}
                    </div>
                    <div className="text-[13px] sm:text-[14px] font-semibold text-[#0b1528] mt-0.5 leading-snug">
                      {t('Prof. Cert & C3 Diploma', 'វិញ្ញាបនបត្រ និង C3')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                      {t('LOCATION', 'ទីតាំង')}
                    </div>
                    <div className="text-[13px] sm:text-[14px] font-semibold text-[#0b1528] mt-0.5 leading-snug">
                      {t('Phnom Penh, Cambodia', 'ភ្នំពេញ, កម្ពុជា')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================================
              5. CHAMFERED EDUCATION TIMELINE CARD (Exact Structure & Text from Reference)
             ===================================================================== */}
          <div
            className="w-full p-[1.5px] bg-slate-300 shadow-[0_18px_40px_-15px_rgba(11,21,40,0.08)]"
            style={{
              clipPath:
                'polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)'
            }}
          >
            <div
              className="w-full bg-white/95 backdrop-blur-md p-6 sm:p-10 lg:p-12"
              style={{
                clipPath:
                  'polygon(23px 0, 100% 0, 100% calc(100% - 23px), calc(100% - 23px) 100%, 0 100%, 0 23px)'
              }}
            >
              {/* Top Section Header Row inside Card with Full-Width Navy Line (Clean Mobile Stacking) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 mb-6 sm:mb-8 border-b-[2px] border-[#0b1528]">
                <div className="flex items-center space-x-2.5 shrink-0">
                  <GraduationCap className="w-5 h-5 text-[#136f82] stroke-[2.2] shrink-0" />
                  <span className="font-mono text-sm sm:text-base font-extrabold tracking-[0.16em] sm:tracking-[0.22em] text-[#0b1528] uppercase">
                    {t('EDUCATION', 'ការអប់រំ')}
                  </span>
                </div>

                <span
                  className="self-start sm:self-auto px-3 py-1 bg-[#facc15] text-[#0b1528] font-mono text-[9.5px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.12em] uppercase whitespace-nowrap"
                  style={{
                    clipPath:
                      'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                  }}
                >
                  {t('PSE INSTITUTE & HIGH SCHOOL', 'វិទ្យាស្ថាន PSE និងវិទ្យាល័យ')}
                </span>
              </div>

              {/* Left-Connected Node Timeline List (Exact Match to Reference Image) */}
              <div className="relative pl-7 sm:pl-10">
                {/* Continuous Vertical Navy Line Connecting the 3 Nodes */}
                <div
                  className="absolute left-[7px] sm:left-[9px] top-2.5 bottom-2.5 w-[2px] bg-[#0b1528]"
                  aria-hidden="true"
                />

                <div className="space-y-9 sm:space-y-10">
                  {timelineItems.map((item) => (
                    <div key={item.id} className="relative group">
                      {/* Solid Navy Circle Node on the Left Line */}
                      <span
                        className="absolute -left-7 sm:-left-10 top-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0b1528] group-hover:bg-[#136f82] ring-4 ring-white transition-colors duration-300"
                        aria-hidden="true"
                      />

                      {/* Title + Right-Aligned Date Row */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                        <h3
                          style={{ fontFamily: "'CollegeBlock20', 'Bebas Neue', sans-serif" }}
                          className="text-xl sm:text-[24px] font-normal tracking-[0.04em] text-[#0b1528] group-hover:text-[#136f82] transition-colors leading-snug"
                        >
                          {item.title}
                        </h3>

                        <span className="font-mono text-sm sm:text-[17px] font-medium text-slate-600 shrink-0">
                          {item.year}
                        </span>
                      </div>

                      {/* Institution Subtitle (if present) */}
                      {item.institution && (
                        <div className="text-[15px] sm:text-[18px] text-slate-600 font-normal mt-0.5">
                          {item.institution}
                        </div>
                      )}

                      {/* Competency Bullet List (for Web & App Development) */}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="mt-3.5 space-y-2 pl-2 sm:pl-4">
                          {item.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start space-x-3 text-[14px] sm:text-[16px] text-slate-600 leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0 mt-2.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
