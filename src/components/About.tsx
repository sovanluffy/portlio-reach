/*
 * From Uiverse.io by muhammad_1180 - https://uiverse.io/muhammad_1180/ordinary-fish-9
 * MIT License, Copyright (c) muhammad_1180 (Muhammad Moazam)
 *
 * From Uiverse.io by sinful_9361 - https://uiverse.io/sinful_9361/proud-kangaroo-29
 * MIT License, Copyright (c) jaykdoe, sinful_9361 (sinful)
 */
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ArrowUpRight, GraduationCap, Briefcase, Code2, Volume2, Square } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { khmerStoryVoice, KHMER_STORY_SCRIPTS, ENGLISH_STORY_SCRIPTS } from '../utils/khmerStoryVoice';

interface AboutShowcaseSlide {
  id: string;
  ribbonText: string;
  ribbonIcon: React.ElementType;
  photoUrl: string;
  photoAlt: string;
  photoPosition?: string;
  overline: string;
  headline: string;
  subhead: string;
  description: string;
  meta: {
    col1Label: string;
    col1Value: string;
    col2Label: string;
    col2Value: string;
    col3Label: string;
    col3Value: string;
  };
  tags: string[];
}

const SHOWCASE_SLIDES: AboutShowcaseSlide[] = [
  {
    id: '01',
    ribbonText: 'SOFTWARE DEV',
    ribbonIcon: Award,
    photoUrl: '/sovannareach-about.jpg',
    photoAlt: 'Thoun Sovannareach - Junior Software Developer',
    photoPosition: 'center 18%',
    overline: 'JUNIOR SOFTWARE DEVELOPER',
    headline: 'GET FOUND. GET CHOSEN.',
    subhead: 'GET BOUGHT. · READ ME. KNOW ME.',
    description:
      'I am a Junior Software Developer with hands-on experience in Full-Stack Web Development, Mobile Application Development, and System Development. Through my experience collaborating with teams, I build modern websites, mobile apps, and practical digital systems for schools and businesses in Cambodia.',
    meta: {
      col1Label: 'EXPERIENCE',
      col1Value: 'Web & Mobile Systems',
      col2Label: 'LOCATION',
      col2Value: 'Phnom Penh, Cambodia',
      col3Label: 'ROLE',
      col3Value: 'Software Developer'
    },
    tags: ['FULL-STACK WEB', 'MOBILE APPS', 'SYSTEM DEV']
  },
  {
    id: '02',
    ribbonText: 'PSE · WMAD',
    ribbonIcon: GraduationCap,
    photoUrl: '/pse-wmad-team.jpg',
    photoAlt: "PSE - Pour un Sourire d'Enfant WMAD Cohort",
    photoPosition: 'center center',
    overline: "PSE · POUR UN SOURIRE D'ENFANT",
    headline: 'WEB & MOBILE DEV',
    subhead: 'PROFESSIONAL CERTIFICATE & C3 DIPLOMA',
    description:
      'Project-based web and mobile application development training with a strong focus on team collaboration and hands-on engineering. Focused on frontend and backend technologies, building real-world projects, and developing practical skills as a full-stack and mobile developer.',
    meta: {
      col1Label: 'PROGRAM',
      col1Value: 'Prof. Cert & Level 3 (C3)',
      col2Label: 'DATE',
      col2Value: 'Jan 2024 – Apr 2026',
      col3Label: 'FOCUS',
      col3Value: 'Web & Mobile Apps'
    },
    tags: ['WEB & MOBILE', 'C3 DIPLOMA', 'TEAMWORK']
  },
  {
    id: '03',
    ribbonText: 'IAPPAREL GROUP',
    ribbonIcon: Briefcase,
    photoUrl: '/iapparel-team.jpg',
    photoAlt: 'IApparel International Group Software & Mobile Development Team',
    photoPosition: 'center 58%',
    overline: 'IAPPAREL INTERNATIONAL GROUP',
    headline: 'SOFTWARE & MOBILE DEV',
    subhead: 'FULL-TIME · AUG 2026 – PRESENT',
    description:
      'Building and maintaining software and mobile solutions using PHP, Laravel, and modern mobile technologies to improve internal business operations, streamline daily workflows, and enhance worker communication. Collaborating with dynamic teams to deliver front-end and back-end features, support user training, and optimize performance.',
    meta: {
      col1Label: 'COMPANY',
      col1Value: 'IApparel Int. Group',
      col2Label: 'TIMELINE',
      col2Value: 'May 2026 – Present',
      col3Label: 'ROLE',
      col3Value: 'Full-Time Developer'
    },
    tags: ['PHP', 'LARAVEL', 'MOBILE APPS', 'UI/UX (FIGMA)']
  },
  {
    id: '04',
    ribbonText: 'MOTHER CARE',
    ribbonIcon: Code2,
    photoUrl: '/mother-care-team.jpg',
    photoAlt: 'Mother Care School Freelance Software Development Team',
    photoPosition: 'center 48%',
    overline: 'MOTHER CARE SCHOOL · FREELANCE',
    headline: 'FULL-STACK & SCRUM MASTER',
    subhead: 'SOFTWARE DEVELOPER · JUL 2025 – AUG 2025',
    description:
      'Developed a full-stack web application utilizing Strapi.js for the backend, React for the frontend, and PostgreSQL for database management with seamless RESTful API integrations. Acted as Scrum Master managing sprint planning and team coordination, and deployed and documented the platform end-to-end for Mother Care School.',
    meta: {
      col1Label: 'CLIENT',
      col1Value: 'Mother Care School',
      col2Label: 'TIMELINE',
      col2Value: 'Jul 2025 – Aug 2025',
      col3Label: 'ROLE',
      col3Value: 'Freelance & Scrum Master'
    },
    tags: ['REACT', 'STRAPI.JS', 'POSTGRESQL', 'GITHUB']
  }
];

const SHOWCASE_SLIDES_KM: AboutShowcaseSlide[] = [
  {
    id: '01',
    ribbonText: 'អ្នកអភិវឌ្ឍន៍កម្មវិធី',
    ribbonIcon: Award,
    photoUrl: '/sovannareach-about.jpg',
    photoAlt: 'Thoun Sovannareach - Junior Software Developer',
    photoPosition: 'center 18%',
    overline: 'អ្នកអភិវឌ្ឍន៍កម្មវិធីវ័យក្មេង',
    headline: 'បង្កើតដំណោះស្រាយឌីជីថល',
    subhead: 'គេហទំព័រ · ទូរស័ព្ទ និងប្រព័ន្ធគ្រប់គ្រង',
    description:
      'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍កម្មវិធីដែលមានបទពិសោធន៍ជាក់ស្តែងក្នុងការអភិវឌ្ឍគេហទំព័រ (Full-Stack Web) កម្មវិធីទូរស័ព្ទ (Mobile Apps) និងប្រព័ន្ធគ្រប់គ្រងឌីជីថល។ តាមរយៈការសហការជាក្រុម ខ្ញុំបានបង្កើតគេហទំព័រ និងប្រព័ន្ធការងារទំនើបៗសម្រាប់សាលារៀន និងអាជីវកម្មនៅកម្ពុជា។',
    meta: {
      col1Label: 'បទពិសោធន៍',
      col1Value: 'គេហទំព័រ និងទូរស័ព្ទ',
      col2Label: 'ទីតាំង',
      col2Value: 'ភ្នំពេញ, កម្ពុជា',
      col3Label: 'តួនាទី',
      col3Value: 'អ្នកអភិវឌ្ឍន៍កម្មវិធី'
    },
    tags: ['FULL-STACK WEB', 'MOBILE APPS', 'SYSTEM DEV']
  },
  {
    id: '02',
    ribbonText: 'វិទ្យាស្ថាន PSE · WMAD',
    ribbonIcon: GraduationCap,
    photoUrl: '/pse-wmad-team.jpg',
    photoAlt: "PSE - Pour un Sourire d'Enfant WMAD Cohort",
    photoPosition: 'center center',
    overline: 'វិទ្យាស្ថាន PSE · ដើម្បីស្នាមញញឹមនៃកុមារ',
    headline: 'ការអភិវឌ្ឍគេហទំព័រ និងទូរស័ព្ទ',
    subhead: 'វិញ្ញាបនបត្រវិជ្ជាជីវៈ និងសញ្ញាបត្រកម្រិត ៣ (C3)',
    description:
      'ការបណ្តុះបណ្តាលផ្តោតលើការអនុវត្តគម្រោងជាក់ស្តែងក្នុងការបង្កើតគេហទំព័រ និងកម្មវិធីទូរស័ព្ទ រួមជាមួយការធ្វើការងារជាក្រុម។ ផ្តោតលើបច្ចេកវិទ្យា Frontend និង Backend ដើម្បីកសាងសមត្ថភាពជាអ្នកអភិវឌ្ឍន៍ Full-Stack និង Mobile។',
    meta: {
      col1Label: 'កម្មវិធីសិក្សា',
      col1Value: 'សញ្ញាបត្រវិជ្ជាជីវៈ C3',
      col2Label: 'កាលបរិច្ឆេទ',
      col2Value: 'មករា 2024 – មេសា 2026',
      col3Label: 'ជំនាញ',
      col3Value: 'គេហទំព័រ និងទូរស័ព្ទ'
    },
    tags: ['WEB & MOBILE', 'C3 DIPLOMA', 'TEAMWORK']
  },
  {
    id: '03',
    ribbonText: 'ក្រុមហ៊ុន IAPPAREL',
    ribbonIcon: Briefcase,
    photoUrl: '/iapparel-team.jpg',
    photoAlt: 'IApparel International Group Software & Mobile Development Team',
    photoPosition: 'center 58%',
    overline: 'ក្រុមហ៊ុន IAPPAREL INTERNATIONAL GROUP',
    headline: 'អ្នកអភិវឌ្ឍន៍កម្មវិធី និងទូរស័ព្ទ',
    subhead: 'ពេញម៉ោង · សីហា 2026 – បច្ចុប្បន្ន',
    description:
      'បង្កើត និងថែទាំប្រព័ន្ធកម្មវិធីកុំព្យូទ័រ និងទូរស័ព្ទដោយប្រើ PHP, Laravel និងបច្ចេកវិទ្យាទំនើបៗ ដើម្បីពង្រឹងប្រតិបត្តិការអាជីវកម្មផ្ទៃក្នុង និងសម្រួលលំហូរការងារប្រចាំថ្ងៃ។ សហការជាមួយក្រុមការងារដើម្បីអភិវឌ្ឍមុខងារ Frontend និង Backend។',
    meta: {
      col1Label: 'ក្រុមហ៊ុន',
      col1Value: 'IApparel Int. Group',
      col2Label: 'រយៈពេល',
      col2Value: 'ឧសភា 2026 – បច្ចុប្បន្ន',
      col3Label: 'តួនាទី',
      col3Value: 'អ្នកអភិវឌ្ឍន៍ពេញម៉ោង'
    },
    tags: ['PHP', 'LARAVEL', 'MOBILE APPS', 'UI/UX (FIGMA)']
  },
  {
    id: '04',
    ribbonText: 'សាលា MOTHER CARE',
    ribbonIcon: Code2,
    photoUrl: '/mother-care-team.jpg',
    photoAlt: 'Mother Care School Freelance Software Development Team',
    photoPosition: 'center 48%',
    overline: 'សាលា MOTHER CARE · គម្រោងឯករាជ្យ',
    headline: 'FULL-STACK & SCRUM MASTER',
    subhead: 'អ្នកអភិវឌ្ឍន៍កម្មវិធី · កក្កដា 2025 – សីហា 2025',
    description:
      'បានអភិវឌ្ឍគេហទំព័រ Full-Stack ដោយប្រើ Strapi.js សម្រាប់ Backend, React សម្រាប់ Frontend និង PostgreSQL សម្រាប់ទិន្នន័យ។ បានដើរតួជា Scrum Master ដឹកនាំការរៀបចំផែនការ Sprint និងដាក់ឱ្យប្រើប្រាស់ប្រព័ន្ធសម្រាប់សាលា Mother Care។',
    meta: {
      col1Label: 'អតិថិជន',
      col1Value: 'សាលា Mother Care',
      col2Label: 'រយៈពេល',
      col2Value: 'កក្កដា 2025 – សីហា 2025',
      col3Label: 'តួនាទី',
      col3Value: 'Freelance & Scrum Master'
    },
    tags: ['REACT', 'STRAPI.JS', 'POSTGRESQL', 'GITHUB']
  }
];

const AUTO_SLIDE_INTERVAL_MS = 4800;
const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const About: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [isSpeakingStory, setIsSpeakingStory] = useState<boolean>(false);
  const { lang, t } = useLanguage();

  // Continuously auto-advance slider every 4.8 seconds (pauses while Khmer story audio is playing)
  useEffect(() => {
    if (isSpeakingStory) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activeSlide, isSpeakingStory]);

  // Stop speech cleanly if component unmounts
  useEffect(() => {
    return () => {
      khmerStoryVoice.stop();
    };
  }, []);

  const handleToggleKhmerVoice = () => {
    if (isSpeakingStory) {
      khmerStoryVoice.stop();
      setIsSpeakingStory(false);
    } else {
      khmerStoryVoice.speakSlide(activeSlide, lang, {
        onStart: () => setIsSpeakingStory(true),
        onEnd: () => setIsSpeakingStory(false)
      });
    }
  };

  const handleSelectSlide = (idx: number) => {
    setActiveSlide(idx);
    if (isSpeakingStory) {
      khmerStoryVoice.speakSlide(idx, lang, {
        onStart: () => setIsSpeakingStory(true),
        onEnd: () => setIsSpeakingStory(false)
      });
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const slides = lang === 'km' ? SHOWCASE_SLIDES_KM : SHOWCASE_SLIDES;
  const current = slides[activeSlide];
  const RibbonIcon = current.ribbonIcon;

  return (
    <section
      id="about"
      className="relative w-full min-h-screen text-[#0b1528] px-4 sm:px-8 lg:px-16 pt-14 pb-28 sm:pt-20 sm:pb-32 overflow-hidden flex flex-col items-center justify-center"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      {/* =========================================================================
          0. UIVERSE.IO "ordinary-fish-9" RADIAL GRADIENT BACKGROUND
             + UIVERSE.IO "proud-kangaroo-29" 3-LAYER ANIMATED STARS (Without Changing Background Color!)
         ========================================================================= */}
      <div className="uiverse-ordinary-fish-bg" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="uiverse-proud-kangaroo-stars" />
        <div className="uiverse-proud-kangaroo-stars2" />
        <div className="uiverse-proud-kangaroo-stars3" />
      </div>

      {/* =========================================================================
          1. TOPOGRAPHIC CONTOUR WAVE LINES IN BACKGROUND CORNERS (Matches Reference)
         ========================================================================= */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-75"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 68%, transparent 96%)',
          maskImage: 'linear-gradient(to bottom, black 68%, transparent 96%)'
        }}
      >
        <path d="M -40 220 C 60 190, 140 100, 180 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M -40 310 C 100 260, 210 140, 265 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M -40 400 C 140 340, 275 185, 350 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1180 -30 C 1220 120, 1330 220, 1480 260" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1100 -30 C 1155 170, 1295 290, 1480 345" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1020 -30 C 1090 220, 1260 360, 1480 420" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1480 580 C 1340 640, 1250 760, 1210 930" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1480 680 C 1370 730, 1300 815, 1275 930" stroke="#dce5e7" strokeWidth="1.2" />
      </svg>

      {/* =========================================================================
          2. TOP SECTION HEADER BANNER (Matches Reference "ACHIEVEMENTS" Header Bar)
         ========================================================================= */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 px-1 sm:px-2 mb-4 sm:mb-7">
        <h1
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
          className={`${
            lang === 'km'
              ? 'text-[30px] sm:text-[46px] lg:text-[56px] leading-[1.45]'
              : 'text-[40px] sm:text-[68px] lg:text-[84px] leading-[0.9]'
          } font-black tracking-[0.01em] text-[#0b1528] uppercase select-none`}
        >
          {t('ABOUT ME', 'អំពីខ្ញុំ')}
        </h1>

        <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
          <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#136f82] uppercase">
            {t('EXPERIENCE & EDUCATION', 'បទពិសោធន៍ និងការអប់រំ')}
          </span>
          <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-slate-500 uppercase mt-0.5">
            {t('SOFTWARE · MOBILE & SYSTEMS', 'កម្មវិធីកុំព្យូទ័រ · ទូរស័ព្ទ និងប្រព័ន្ធឌីជីថល')}
          </span>
        </div>
      </div>

      {/* =========================================================================
          3. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
         ========================================================================= */}
      <div className="relative z-10 w-full max-w-[1320px] min-h-[540px] mx-auto flex items-center justify-center px-4 sm:px-10 lg:px-14 py-8 sm:py-10">
        {/* 4 Corner Reticle L-Brackets */}
        <span className="absolute top-2 left-2 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute top-2 right-2 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
        <span className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />

        {/* =====================================================================
            BALANCED 1:1 TWO-COLUMN SHOWCASE (Clean, Silky Crossfade & Vertical Glide)
           ===================================================================== */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN (6 cols): Chamfered Cut-Corner Visual Frame + Gold Ribbon Badge */}
          <div className="lg:col-span-6 relative">
            {/* Top-Right Chamfered Gold Ribbon Badge */}
            <div
              className="absolute -top-3.5 right-6 z-30 bg-[#facc15] text-[#0b1528] px-4 py-1.5 flex items-center space-x-1.5 shadow-[0_8px_20px_rgba(250,204,21,0.3)]"
              style={{
                clipPath:
                  'polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px)'
              }}
            >
              <RibbonIcon className="w-3.5 h-3.5 stroke-[2.3]" />
              <span
                style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
                className="text-[14px] font-black tracking-[0.08em] uppercase leading-none pt-0.5"
              >
                {current.ribbonText}
              </span>
            </div>

            {/* Outer 1.5px Chamfered Border Wrapper */}
            <div
              className="p-[1.5px] bg-slate-300 shadow-[0_24px_50px_-15px_rgba(11,21,40,0.12)]"
              style={{
                clipPath:
                  'polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)'
              }}
            >
              {/* Inner Chamfered Card Surface */}
              <div
                className="relative w-full h-[270px] sm:h-[390px] lg:h-[440px] bg-[#f8fafb] flex items-center justify-center overflow-hidden"
                style={{
                  clipPath:
                    'polygon(23px 0, 100% 0, 100% calc(100% - 23px), calc(100% - 23px) 100%, 0 100%, 0 23px)'
                }}
              >
                {/* All 4 Slides Permanently Mounted — Pure CSS Opacity Crossfade (No Zoom-Out!) */}
                {SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = activeSlide === idx;
                  return (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <img
                        src={slide.photoUrl}
                        alt={slide.photoAlt}
                        style={{ objectPosition: slide.photoPosition || 'center center' }}
                        className="w-full h-full object-cover block select-none"
                      />
                    </div>
                  );
                })}

                {/* Subtle Bottom Gradient Scrim for Crisp Pagination Visibility */}
                <div
                  className="absolute inset-x-0 bottom-0 h-16 z-15 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(11,21,40,0.38) 0%, rgba(11,21,40,0) 100%)'
                  }}
                />

                {/* Bottom Pagination Dots + Animated Auto-Slide Yellow Progress Pill */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2">
                  {SHOWCASE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      className={`relative overflow-hidden transition-all duration-300 rounded-full cursor-pointer shadow-xs ${
                        activeSlide === idx
                          ? 'w-9 h-2 bg-white/40 backdrop-blur-xs'
                          : 'w-2 h-2 bg-white/75 hover:bg-white'
                      }`}
                      aria-label={`Slide ${slide.id}`}
                    >
                      {activeSlide === idx && (
                        <motion.span
                          key={`progress-${activeSlide}`}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{
                            duration: AUTO_SLIDE_INTERVAL_MS / 1000,
                            ease: 'linear'
                          }}
                          className="absolute inset-y-0 left-0 bg-[#facc15] rounded-full"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (6 cols): Clean Sequential Crossfade & Vertical Glide (Zero Text Collision!) */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center">
            <div className="relative w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`info-${current.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                  className="w-full flex flex-col items-start will-change-[opacity,transform]"
                >
                  {/* Small Tracked Teal Overline */}
                  <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#136f82] uppercase mb-2.5 leading-relaxed">
                    {current.overline}
                  </span>

                  {/* Single-Line Heavy Condensed Navy Title (Responsive Size & Line-Height for Mobile / Desktop) */}
                  <h2
                    style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                    className={`${
                      lang === 'km'
                        ? 'text-[23px] sm:text-[32px] xl:text-[40px] leading-[1.55] mb-1'
                        : 'text-[34px] sm:text-[52px] xl:text-[68px] leading-[0.98] sm:whitespace-nowrap'
                    } font-black tracking-[0.01em] text-[#0b1528] uppercase`}
                  >
                    {current.headline}
                  </h2>

                  {/* Single-Line Heavy Condensed Teal Subtitle */}
                  <div
                    style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                    className={`${
                      lang === 'km'
                        ? 'text-[16px] sm:text-[20px] xl:text-[22px] leading-[1.6] mt-1'
                        : 'text-[19px] sm:text-[26px] xl:text-[32px] leading-[1.12] mt-1.5'
                    } font-black tracking-[0.02em] text-[#136f82] uppercase`}
                  >
                    {current.subhead}
                  </div>

                  {/* Balanced 4-Line Story Paragraph */}
                  <p className="mt-5 text-[15px] sm:text-[16px] text-slate-600 leading-[1.68] font-normal max-w-[540px]">
                    {current.description}
                  </p>

                  {/* 3-Column Metadata Hairline Grid (Full Text Visible — No Truncation!) */}
                  <div className="w-full max-w-[560px] grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 py-4 my-5 sm:my-6 border-y border-slate-300/90 bg-white/75 backdrop-blur-xs px-3.5 sm:px-4">
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                        {current.meta.col1Label}
                      </div>
                      <div className="text-[13px] sm:text-[13.5px] font-bold text-[#0b1528] mt-0.5 leading-snug">
                        {current.meta.col1Value}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                        {current.meta.col2Label}
                      </div>
                      <div className="text-[13px] sm:text-[13.5px] font-bold text-[#0b1528] mt-0.5 leading-snug">
                        {current.meta.col2Value}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#136f82] uppercase">
                        {current.meta.col3Label}
                      </div>
                      <div className="text-[13px] sm:text-[13.5px] font-bold text-[#0b1528] mt-0.5 leading-snug">
                        {current.meta.col3Value}
                      </div>
                    </div>
                  </div>

                  {/* Single-Row Outlined Technical Tags */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-6 sm:mb-7">
                    {current.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-slate-300 bg-white/90 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0b1528] uppercase shadow-2xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Row: Chamfered Teal Button + Khmer Voice Story Button + Secondary Slide Link */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group bg-[#136f82] hover:bg-[#0e5a6a] text-white font-mono text-xs font-semibold tracking-[0.12em] uppercase px-5 sm:px-6 py-3.5 flex items-center space-x-2.5 shadow-sm transition-colors cursor-pointer"
                style={{
                  clipPath:
                    'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
                }}
              >
                <span>{t('READ THE STORY', 'អានរឿងរ៉ាវបន្ថែម')}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* Khmer Story Voice Narrator Button */}
              <button
                type="button"
                onClick={handleToggleKhmerVoice}
                className={`group font-khmer-bayon text-xs sm:text-[13px] font-bold px-4 sm:px-5 py-3 flex items-center space-x-2 shadow-sm transition-colors cursor-pointer ${
                  isSpeakingStory
                    ? 'bg-[#0b1528] text-[#facc15]'
                    : 'bg-[#facc15] hover:bg-[#eab308] text-[#0b1528]'
                }`}
                style={{
                  clipPath:
                    'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
                }}
                title="ស្តាប់រឿងរ៉ាវរបស់ខ្ញុំជាភាសាខ្មែរ (Listen to my story in Khmer)"
              >
                {isSpeakingStory ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>{t('STOP VOICE', 'បញ្ឈប់សំឡេង')}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>{t('LISTEN MY STORY (EN)', 'ស្តាប់រឿងរ៉ាវខ្ញុំ (ខ្មែរ)')}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectSlide((activeSlide + 1) % SHOWCASE_SLIDES.length)}
                className="font-mono text-xs font-bold tracking-[0.12em] text-[#0b1528] hover:text-[#136f82] bg-white/85 hover:bg-white px-3.5 py-2.5 border border-slate-300 hover:border-[#136f82] uppercase transition-colors cursor-pointer shadow-2xs"
              >
                {activeSlide === 0
                  ? t('PSE EDUCATION →', 'ការអប់រំនៅ PSE →')
                  : activeSlide === 1
                  ? t('IAPPAREL EXPERIENCE →', 'បទពិសោធន៍នៅ IAPPAREL →')
                  : activeSlide === 2
                  ? t('MOTHER CARE SCHOOL →', 'សាលា MOTHER CARE →')
                  : t('DEVELOPER BIO →', 'ប្រវត្តិរូបសង្ខេប →')}
              </button>
            </div>

            {/* Live Khmer Narration Caption HUD Strip (Appears while speaking) */}
            <AnimatePresence>
              {isSpeakingStory && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 w-full max-w-[560px] p-[1px] bg-[#136f82]/50 shadow-md"
                  style={{
                    clipPath:
                      'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
                  }}
                >
                  <div
                    className="bg-[#0b1528]/95 text-white px-4 py-3 flex items-start space-x-3"
                    style={{
                      clipPath:
                        'polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px)'
                    }}
                  >
                    <span className="flex items-end space-x-[2px] h-4 mt-1 shrink-0" aria-hidden="true">
                      <span className="w-[2px] h-3.5 bg-[#facc15] rounded-full animate-pulse" />
                      <span className="w-[2px] h-2 bg-[#25b2ff] rounded-full animate-pulse delay-75" />
                      <span className="w-[2px] h-4 bg-[#facc15] rounded-full animate-pulse delay-150" />
                      <span className="w-[2px] h-2.5 bg-[#25b2ff] rounded-full animate-pulse delay-200" />
                    </span>
                    <p className="font-khmer-bayon text-[13px] sm:text-[14px] text-white/95 leading-[1.8] m-0">
                      {lang === 'km' ? KHMER_STORY_SCRIPTS[activeSlide] : ENGLISH_STORY_SCRIPTS[activeSlide]}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
