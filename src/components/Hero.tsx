import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Target,
  Users,
  BookOpen,
  Sparkles,
  FolderKanban,
  User,
  Wrench,
  Clock,
  Mail,
  ArrowRight,
  ArrowDown,
  X,
  ExternalLink,
  MapPin,
  Volume2,
  Square,
} from "lucide-react";
import { ambientSound } from "../utils/audioSynth";
import { khmerStoryVoice } from "../utils/khmerStoryVoice";
import { useLanguage } from "../context/LanguageContext";

interface HeroProps {
  onViewWork: () => void;
  onContact: () => void;
  onNavigateSection?: (sectionId: string) => void;
  /** Hero videos start downloading only after the IntroLoader finishes, so the intro video gets full bandwidth. */
  isIntroDone?: boolean;
  /** Triggers the smooth zoom-out settle animation on Hero as IntroLoader zooms in and fades out. */
  isHeroRevealed?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onViewWork,
  onContact,
  onNavigateSection,
  isIntroDone = true,
  isHeroRevealed = true,
}) => {
  const { lang, t } = useLanguage();
  const [isSoundOn, setIsSoundOn] = useState<boolean>(false);
  const [isSpeakingStory, setIsSpeakingStory] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    return khmerStoryVoice.subscribe((speaking) => setIsSpeakingStory(speaking));
  }, []);

  const handleToggleHeroStoryVoice = () => {
    if (isSpeakingStory) {
      khmerStoryVoice.stop();
      setIsSpeakingStory(false);
    } else {
      khmerStoryVoice.speakFullStory(lang, {
        onStart: () => setIsSpeakingStory(true),
        onEnd: () => setIsSpeakingStory(false),
      });
    }
  };
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Dual-video buffer state for seamless crossfade & transform looping
  const [activeBuffer, setActiveBuffer] = useState<"A" | "B">("A");
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const isCrossfadingRef = useRef<boolean>(false);

  const CROSSFADE_DURATION = 1.4; // seconds before end to start smooth crossfade transform

  const triggerCrossfade = useCallback((nextBuffer: "A" | "B") => {
    if (isCrossfadingRef.current) return;
    isCrossfadingRef.current = true;

    const incomingVideo =
      nextBuffer === "B" ? videoBRef.current : videoARef.current;
    const outgoingVideo =
      nextBuffer === "B" ? videoARef.current : videoBRef.current;

    if (incomingVideo) {
      incomingVideo.currentTime = 0;
      incomingVideo.play().catch(() => {});
    }
    setActiveBuffer(nextBuffer);

    setTimeout(() => {
      if (outgoingVideo) {
        outgoingVideo.pause();
      }
      isCrossfadingRef.current = false;
    }, CROSSFADE_DURATION * 1000);
  }, []);

  useEffect(() => {
    if (!isIntroDone) return;
    const vidA = videoARef.current;
    if (vidA) {
      vidA.load();
      vidA.play().catch(() => {});
    }
  }, [isIntroDone]);

  const handleTimeUpdateA = () => {
    const vid = videoARef.current;
    if (!vid || activeBuffer !== "A" || isCrossfadingRef.current) return;
    if (vid.duration && vid.duration - vid.currentTime <= CROSSFADE_DURATION) {
      triggerCrossfade("B");
    }
  };

  const handleTimeUpdateB = () => {
    const vid = videoBRef.current;
    if (!vid || activeBuffer !== "B" || isCrossfadingRef.current) return;
    if (vid.duration && vid.duration - vid.currentTime <= CROSSFADE_DURATION) {
      triggerCrossfade("A");
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientWidth, clientHeight } = e.currentTarget;
    const x = (e.clientX / clientWidth - 0.5) * 18;
    const y = (e.clientY / clientHeight - 0.5) * 18;
    setMousePos({ x, y });
  };

  const toggleSound = () => {
    const state = ambientSound.toggle();
    setIsSoundOn(state);
  };

  const handleJump = (sectionId: string) => {
    setIsMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const coreValues = [
    { label: t("Responsible", "ទំនួលខុសត្រូវ"), icon: ShieldCheck },
    { label: t("Focused", "ផ្តោតអារម្មណ៍"), icon: Target },
    { label: t("Teamwork", "ការងារជាក្រុម"), icon: Users },
    { label: t("Learning", "ការសិក្សាថ្មីៗ"), icon: BookOpen },
  ];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen lg:h-[100vh] lg:min-h-[700px] overflow-hidden select-none flex flex-col justify-between bg-[#1b4d2e]"
    >
      {/* =========================================================================
          1. SEAMLESS DUAL-BUFFER FOREST VIDEO BACKGROUND WITH SMOOTH TRANSFORM
         ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: mousePos.x * -0.35,
            y: mousePos.y * -0.35,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 65 }}
          className="relative w-full h-full"
        >
          {/* Video Buffer A */}
          <video
            ref={videoARef}
            src={
              isIntroDone
                ? "/From Klickpin.com- Fresh morning rhythm ideas with timeless style made to spark ideas in seconds that feel easy to keep-pin-id-614459942940152498.mp4"
                : undefined
            }
            preload={isIntroDone ? "auto" : "none"}
            autoPlay
            muted
            playsInline
            onTimeUpdate={handleTimeUpdateA}
            onEnded={() => triggerCrossfade("B")}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-[opacity,transform,filter]"
            style={{
              opacity: activeBuffer === "A" ? 1 : 0,
              transform: activeBuffer === "A" ? "scale(1.03)" : "scale(1.09)",
              filter: activeBuffer === "A" ? "blur(0px)" : "blur(4px)",
              transition: `opacity ${CROSSFADE_DURATION}s cubic-bezier(0.4, 0, 0.2, 1), transform ${CROSSFADE_DURATION + 0.4}s cubic-bezier(0.22, 1, 0.36, 1), filter ${CROSSFADE_DURATION}s ease-in-out`,
            }}
          />

          {/* Video Buffer B (Second Video — Crossfades in smoothly before Buffer A ends) */}
          <video
            ref={videoBRef}
            src={isIntroDone ? "/forest-bg-2.mp4" : undefined}
            muted
            playsInline
            preload={isIntroDone ? "auto" : "none"}
            onTimeUpdate={handleTimeUpdateB}
            onEnded={() => triggerCrossfade("A")}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-[opacity,transform,filter]"
            style={{
              opacity: activeBuffer === "B" ? 1 : 0,
              transform: activeBuffer === "B" ? "scale(1.03)" : "scale(1.09)",
              filter: activeBuffer === "B" ? "blur(0px)" : "blur(4px)",
              transition: `opacity ${CROSSFADE_DURATION}s cubic-bezier(0.4, 0, 0.2, 1), transform ${CROSSFADE_DURATION + 0.4}s cubic-bezier(0.22, 1, 0.36, 1), filter ${CROSSFADE_DURATION}s ease-in-out`,
            }}
          />
        </motion.div>

        {/* Subtle atmospheric gradient & vignette for crisp text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 55% 50%, rgba(10, 32, 18, 0.25) 0%, rgba(8, 24, 14, 0.45) 100%)",
          }}
        />
      </div>

      {/* Top spacer for unified fixed Navbar */}
      <div className="h-16 shrink-0" />

      {/* =========================================================================
          4. MAIN HERO CENTER STAGE
             (Full-Height Bottom-Anchored Portrait + "i am SOVANNAREACH" Layout)
         ========================================================================= */}
      <div
        className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 flex-1 flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-4 sm:gap-8 pt-2 will-change-[transform,opacity]"
        style={{
          transform: isHeroRevealed
            ? "scale3d(1, 1, 1)"
            : "scale3d(1.08, 1.08, 1)",
          opacity: isHeroRevealed ? 1 : 0.4,
          transition:
            "transform 1.05s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* LEFT: Tall Cutout Photo Anchored Flush to the Bottom of the Screen */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-end justify-center lg:justify-start self-center lg:self-end order-2 lg:order-1 mt-auto"
        >
          <img
            src="/sovannareach-cutout.png"
            alt="Thoun Sovannareach"
            className="h-[44vh] sm:h-[60vh] md:h-[72vh] lg:h-[88vh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] pointer-events-none block"
          />
        </motion.div>

        {/* RIGHT: Exact Typography & Core Values from Uploaded Forest Reference */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col items-center justify-center text-center w-full max-w-2xl my-auto pb-2 lg:pb-12 order-1 lg:order-2"
        >
          {/* 1. "i am" in cursive script with 3 yellow spark rays */}
          <div className="relative inline-flex items-center justify-center mb-1">
            <span className="font-hand text-4xl sm:text-5xl md:text-6xl text-white tracking-wide drop-shadow-[0_3px_10px_rgba(0,0,0,0.35)] -rotate-3">
              {t("i am", "ខ្ញុំឈ្មោះ")}
            </span>
            {/* 3 Yellow Spark Rays */}
            <svg
              width="38"
              height="38"
              viewBox="0 0 40 40"
              fill="none"
              className=" -mt-6 -ml-1 text-[#f7e600] drop-shadow-sm"
            >
              <line
                x1="8"
                y1="22"
                x2="14"
                y2="8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="15"
                y1="26"
                x2="27"
                y2="15"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="18"
                y1="32"
                x2="32"
                y2="28"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 2. "SOVANNAREACH" (White + Sky Blue Bold Italic) */}
          <div className="relative inline-block">
            <h1
              className={`font-sans font-black ${
                lang === "km"
                  ? "not-italic text-3xl sm:text-5xl md:text-6xl leading-[1.55] py-1"
                  : "italic text-4xl sm:text-6xl md:text-7xl leading-none"
              } tracking-tight uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]`}
            >
              <span className="text-white">
                {lang === "km" ? "ធួន " : "SOVANNA"}
              </span>
              <span className="text-[#25b2ff]">
                {lang === "km" ? "សុវណ្ណារាជ" : "REACH"}
              </span>
            </h1>

            {/* Curved Yellow Swoosh Underline */}
            <svg
              viewBox="0 0 500 26"
              fill="none"
              className="w-[92%] mx-auto mt-1 sm:mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
            >
              <path
                d="M 8 18 Q 250 4 492 18"
                stroke="#f7e600"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 3. "JUNIOR SOFTWARE DEVELOPER" Subtitle */}
          <p className="mt-3 sm:mt-4 font-sans font-semibold text-xs sm:text-base md:text-lg tracking-[0.28em] text-white uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {t(
              "JUNIOR SOFTWARE DEVELOPER",
              "អ្នកអភិវឌ្ឍន៍កម្មវិធី និងគេហទំព័រ",
            )}
          </p>

          {/* 4. Four Pillars: Responsible | Focused | Teamwork | Learning (Chamfered Border Wrapper) */}
          <div
            className="mt-7 sm:mt-9 w-full max-w-xl p-[1px] bg-white/35 shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
            style={{
              clipPath:
                "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)",
            }}
          >
            <div
              className="w-full bg-black/30 backdrop-blur-md px-3 sm:px-6 py-4 sm:py-5"
              style={{
                clipPath:
                  "polygon(13px 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%, 0 13px)",
              }}
            >
              <div className="grid grid-cols-4 divide-x divide-white/30">
                {coreValues.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center justify-center px-1.5 sm:px-3 group"
                    >
                      <Icon
                        strokeWidth={1.75}
                        className="w-7 h-7 sm:w-9 sm:h-9 text-white mb-2 group-hover:text-[#f7e600] group-hover:scale-110 transition-all duration-300"
                      />
                      <span className="font-mono text-[10px] sm:text-xs font-medium text-white/95 tracking-[0.08em] uppercase">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Chamfered Action Buttons (Matched to About Me Border & Style) */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            {/* Chamfered Primary Button (Same Polygon Cut-Corner as "READ THE STORY") */}
            <button
              onClick={onViewWork}
              className="group bg-[#25b2ff] hover:bg-[#136f82] text-white font-mono text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase px-6 py-3.5 flex items-center space-x-2.5 shadow-[0_10px_25px_rgba(37,178,255,0.35)] transition-colors duration-300 cursor-pointer"
              style={{
                clipPath:
                  "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
              }}
            >
              <span>{t("EXPLORE MY PROJECTS", "មើលគម្រោងរបស់ខ្ញុំ")}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Sharp Rectangular Outlined Secondary Button (Same Border Style as C3 DIPLOMA / TEAMWORK) */}
            <button
              onClick={onContact}
              className="border border-white/55 hover:border-[#facc15] bg-black/25 hover:bg-black/45 backdrop-blur-md px-6 py-3.5 font-mono text-xs sm:text-[13px] font-medium tracking-[0.12em] text-white hover:text-[#facc15] uppercase transition-colors duration-300 cursor-pointer"
            >
              {t("CONTACT ME", "ទាក់ទងមកខ្ញុំ")}
            </button>

            {/* Chamfered Gold Khmer Voice Story Button */}
            <button
              type="button"
              onClick={handleToggleHeroStoryVoice}
              className={`font-khmer-bayon px-5 py-3 text-xs sm:text-[13.5px] font-bold flex items-center space-x-2 shadow-[0_10px_25px_rgba(250,204,21,0.3)] transition-colors duration-300 cursor-pointer ${
                isSpeakingStory
                  ? "bg-[#0b1528] text-[#facc15]"
                  : "bg-[#facc15] hover:bg-[#fde047] text-[#0b1528]"
              }`}
              style={{
                clipPath:
                  "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
              }}
              title="ស្តាប់រឿងរ៉ាវរបស់ខ្ញុំជាភាសាខ្មែរ (Listen to my story in Khmer)"
            >
              {isSpeakingStory ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>{t("STOP VOICE", "បញ្ឈប់សំឡេង")}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>{t("LISTEN MY STORY (EN)", "ស្តាប់រឿងរ៉ាវខ្ញុំ (ខ្មែរ)")}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* =========================================================================
          5. FULL-SCREEN NAVIGATION MENU MODAL
         ========================================================================= */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#0d2616]/95 backdrop-blur-xl text-white flex flex-col justify-between p-6 sm:p-12 pointer-events-auto"
          >
            <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#76c84d]">
                SOVANNAREACH // INDEX
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="max-w-4xl mx-auto w-full my-auto flex flex-col space-y-4 sm:space-y-6">
              {[
                {
                  id: "hero",
                  label: "01. HOME // FOREST HERO",
                  icon: Sparkles,
                },
                { id: "about", label: "02. ABOUT ME // STORY", icon: User },
                { id: "skills", label: "03. SKILLS // TOOLBOX", icon: Wrench },
                {
                  id: "projects",
                  label: "04. SELECTED WORKS // PROJECTS",
                  icon: FolderKanban,
                },
                {
                  id: "journey",
                  label: "05. TIMELINE // EXPERIENCE",
                  icon: Clock,
                },
                {
                  id: "education",
                  label: "06. EDUCATION // PSE WMAD",
                  icon: BookOpen,
                },
                {
                  id: "contact",
                  label: "07. GET IN TOUCH // HIRE",
                  icon: Mail,
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    onClick={() => handleJump(item.id)}
                    className="group flex items-center justify-between text-left py-2 border-b border-white/15 hover:border-[#25b2ff] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <Icon className="w-5 h-5 text-[#25b2ff] group-hover:scale-125 transition-transform" />
                      <span className="font-display font-black text-2xl sm:text-4xl md:text-5xl tracking-tight text-white/80 group-hover:text-white group-hover:translate-x-3 transition-all">
                        {item.label}
                      </span>
                    </div>
                    <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-[#f7e600]" />
                  </motion.button>
                );
              })}
            </div>

            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/50 pt-6 border-t border-white/15">
              <span>© {new Date().getFullYear()} THOUN SOVANNAREACH</span>
              <span className="mt-2 sm:mt-0">
                PHNOM PENH, CAMBODIA • JUNIOR SOFTWARE DEVELOPER
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
