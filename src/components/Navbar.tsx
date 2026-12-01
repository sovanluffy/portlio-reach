/*
 * From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/brown-mule-100
 * MIT License, Copyright (c) neerajbaniwal (Neeraj), elijahgummer (Elijah W Gummer)
 */
import React, { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  FolderKanban,
  User,
  Wrench,
  Clock,
  Mail,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { khmerStoryVoice } from "../utils/khmerStoryVoice";
import { useLanguage } from "../context/LanguageContext";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
  isOverDark?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isOverDarkSection, setIsOverDarkSection] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  // Detect when user scrolls past the Hero section AND when Navbar is over dark sections (Skills / lower About starfield)
  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      const threshold = heroEl
        ? heroEl.offsetHeight - 90
        : window.innerHeight - 90;
      setIsPastHero(window.scrollY > threshold);

      const navProbeY = 38;
      const skillsEl = document.getElementById("skills");
      const aboutEl = document.getElementById("about");

      let overDark = false;
      if (skillsEl) {
        const sRect = skillsEl.getBoundingClientRect();
        if (sRect.top <= navProbeY + 28 && sRect.bottom >= navProbeY) {
          overDark = true;
        }
      }
      if (!overDark && aboutEl) {
        const aRect = aboutEl.getBoundingClientRect();
        // Bottom 220px of About Me is the dark cosmic plum starfield blending into Skills
        if (aRect.bottom <= 220 && aRect.bottom >= navProbeY) {
          overDark = true;
        }
      }

      setIsOverDarkSection(overDark);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    return khmerStoryVoice.subscribe((speaking) => setIsSoundOn(speaking));
  }, []);

  const toggleSound = () => {
    if (isSoundOn) {
      khmerStoryVoice.stop();
      setIsSoundOn(false);
    } else {
      khmerStoryVoice.speakFullStory(lang, {
        onStart: () => setIsSoundOn(true),
        onEnd: () => setIsSoundOn(false),
      });
    }
  };

  const navItems = [
    { id: "hero", label: t("01. HOME", "01. ទំព័រដើម"), icon: Sparkles },
    { id: "about", label: t("02. ABOUT ME", "02. អំពីខ្ញុំ"), icon: User },
    { id: "projects", label: t("03. SELECTED WORK", "03. គម្រោងសំខាន់ៗ"), icon: FolderKanban },
    { id: "skills", label: t("04. SERVICES & SKILLS", "04. ជំនាញបច្ចេកទេស"), icon: Wrench },
    { id: "journey", label: t("05. JOURNEY", "05. បទពិសោធន៍ការងារ"), icon: Clock },
    { id: "contact", label: t("06. CONTACT", "06. ទំនាក់ទំនង"), icon: Mail },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        id="main-navbar"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
        className={`fixed top-0 left-0 right-0 z-50 w-full px-3.5 sm:px-7 lg:px-10 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 select-none transition-all duration-300 ${
          !isPastHero
            ? "bg-transparent border-b border-transparent"
            : isOverDarkSection
            ? "bg-[#120b18]/80 backdrop-blur-md border-b border-white/20 shadow-[0_8px_28px_rgba(0,0,0,0.4)]"
            : "bg-white/85 backdrop-blur-md border-b border-slate-300/95 shadow-[0_8px_24px_rgba(11,21,40,0.06)]"
        }`}
      >
        {/* Left Group: Geometric Monogram + Brand Name (120fps GPU FLIP Layout Glide Between Center & Logo) */}
        <div className="flex items-center min-w-0">
          <button
            onClick={() => handleItemClick("hero")}
            className={`relative z-10 flex items-center justify-center transition-colors duration-300 focus:outline-none cursor-pointer shrink-0 ${
              isOverDarkSection
                ? "text-white hover:text-[#facc15]"
                : "text-neutral-950 hover:opacity-75"
            }`}
            aria-label="Home"
          >
            <svg
              viewBox="0 0 28 28"
              fill="currentColor"
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-[27px] md:h-[27px]"
            >
              <path d="M4 12C4 6.5 8.5 2 14 2V9C10.5 9 8 11.5 8 15H4V12Z" />
              <path d="M16 4H24C24 8.5 20.5 11 16 11V4Z" />
              <path d="M14 13H21C23.5 13 25 14.8 25 17.2C25 19.6 23.5 21 21 21H14V13Z" />
              <circle cx="7.5" cy="21.5" r="4.5" />
              <path d="M14 22H24C24 25.3 21.3 27 17.5 27H14V22Z" />
            </svg>
          </button>

          {/* Full-Width Track Spanning from Next-to-Logo to Right Edge — Uses Framer Motion layout (pure GPU translate3d) */}
          <div
            className={`ml-2 sm:ml-3 md:ml-0 md:fixed md:top-2.5 md:sm:top-3.5 md:left-[64px] lg:left-[76px] md:right-[64px] lg:right-[76px] flex items-center pointer-events-none min-w-0 ${
              isPastHero ? "md:justify-start" : "md:justify-center"
            }`}
          >
            <motion.button
              type="button"
              layout
              transition={{
                layout: {
                  type: "spring",
                  stiffness: 170,
                  damping: 26,
                  mass: 0.85,
                },
              }}
              onClick={() => handleItemClick("hero")}
              className="pointer-events-auto cursor-pointer bg-transparent border-0 p-0 focus:outline-none will-change-transform truncate"
            >
              <p
                className={`uiverse-brown-mule-txt text-[11.5px] sm:text-sm md:text-[15px] m-0 whitespace-nowrap ${
                  isOverDarkSection ? "is-dark-section" : ""
                }`}
              >
                <span className="font-en-college text-[1.05em]">WANAREACH</span>
                <span> · </span>
                <span className="font-khmer-fasthand text-[1.12em]">
                  ណ្ណារាជ
                </span>
              </p>
            </motion.button>
          </div>
        </div>

        {/* Far Right: Compact LANGUAGE (EN / ខ្មែរ) + SOUND |||| + MENU */}
        <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 shrink-0">
          {/* Sleek Compact Two-Segment Language Toggle Button (EN | ខ្មែរ) */}
          <button
            type="button"
            onClick={toggleLang}
            className={`inline-flex items-center p-[1px] transition-colors cursor-pointer ${
              isOverDarkSection
                ? "bg-white/40 hover:bg-[#facc15]"
                : "bg-[#0b1528]/75 hover:bg-[#136f82]"
            }`}
            style={{
              clipPath:
                "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)",
            }}
            title={lang === "en" ? "ប្តូរទៅភាសាខ្មែរ (Switch to Khmer)" : "Switch to English"}
            aria-label="Toggle language between English and Khmer"
          >
            <span
              className={`lang-en-pill font-en-college px-1.5 sm:px-2 py-1 text-[9.5px] sm:text-[10.5px] leading-none tracking-[0.06em] transition-colors ${
                lang === "en"
                  ? "bg-[#facc15] text-[#0b1528] font-bold"
                  : "bg-[#0b1528]/90 text-white/85 hover:text-white"
              }`}
              style={{
                clipPath: "polygon(3.5px 0, 100% 0, 100% 100%, 0 100%, 0 3.5px)",
              }}
            >
              EN
            </span>
            <span
              className={`font-khmer-bayon px-1.5 sm:px-2 py-1 text-[9.5px] sm:text-[10.5px] leading-none transition-colors ${
                lang === "km"
                  ? "bg-[#facc15] text-[#0b1528] font-bold"
                  : "bg-[#0b1528]/90 text-white/90 hover:text-white"
              }`}
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 3.5px), calc(100% - 3.5px) 100%, 0 100%)",
              }}
            >
              ខ្មែរ
            </span>
          </button>

          {/* SOUND |||| Toggle (Icon-only on narrow mobile, label + bars on sm+) */}
          <button
            onClick={toggleSound}
            className={`flex items-center space-x-1.5 sm:space-x-2 transition-colors duration-300 focus:outline-none cursor-pointer ${
              isOverDarkSection
                ? "text-white hover:text-[#facc15]"
                : "text-neutral-950 hover:opacity-70"
            }`}
            title={isSoundOn ? "Mute sound" : "Play ambient sound"}
          >
            <span className="hidden sm:inline font-mono text-[11px] md:text-xs font-bold tracking-[0.15em] uppercase leading-none">
              {t("SOUND", "សំឡេង")}
            </span>
            <span className="flex items-center space-x-[2px] h-3 sm:h-3.5">
              <span
                className={`w-[1.6px] sm:w-[1.8px] rounded-full transition-all duration-300 ${
                  isOverDarkSection ? "bg-[#facc15]" : "bg-neutral-950"
                } ${isSoundOn ? "h-3 sm:h-3.5 animate-pulse" : "h-2 sm:h-2.5"}`}
              />
              <span
                className={`w-[1.6px] sm:w-[1.8px] rounded-full transition-all duration-300 ${
                  isOverDarkSection ? "bg-white" : "bg-neutral-950"
                } ${
                  isSoundOn
                    ? "h-1.5 sm:h-2 animate-pulse delay-75"
                    : "h-1.5 sm:h-2"
                }`}
              />
              <span
                className={`w-[1.6px] sm:w-[1.8px] rounded-full transition-all duration-300 ${
                  isOverDarkSection ? "bg-[#facc15]" : "bg-neutral-950"
                } ${
                  isSoundOn
                    ? "h-3 sm:h-3.5 animate-pulse delay-150"
                    : "h-2 sm:h-2.5"
                }`}
              />
              <span
                className={`w-[1.6px] sm:w-[1.8px] rounded-full transition-all duration-300 ${
                  isOverDarkSection ? "bg-white" : "bg-neutral-950"
                } ${
                  isSoundOn
                    ? "h-1.5 sm:h-2 animate-pulse delay-200"
                    : "h-2.5 sm:h-3"
                }`}
              />
            </span>
          </button>

          {/* MENU Trigger */}
          <button
            onClick={() => setMenuOpen(true)}
            className={`font-mono text-[11px] sm:text-xs md:text-[13px] font-bold tracking-[0.12em] uppercase leading-none transition-colors duration-300 focus:outline-none cursor-pointer ${
              isOverDarkSection
                ? "text-white hover:text-[#facc15]"
                : "text-neutral-950 hover:opacity-70"
            }`}
          >
            {t("MENU", "ម៉ឺនុយ")}
          </button>
        </div>
      </header>

      {/* Fullscreen Clean Menu Modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-neutral-950/90 backdrop-blur-2xl text-white flex flex-col justify-between p-6 sm:p-12"
          >
            <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-neutral-400">
                SOVANNAREACH // NAVIGATION
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="max-w-4xl mx-auto w-full my-auto flex flex-col space-y-3 sm:space-y-5">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    onClick={() => handleItemClick(item.id)}
                    className="group flex items-center justify-between text-left py-2.5 border-b border-white/10 hover:border-white transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <Icon
                        className={`w-5 h-5 transition-transform group-hover:scale-125 ${
                          isActive
                            ? "text-[#25b2ff]"
                            : "text-neutral-400 group-hover:text-white"
                        }`}
                      />
                      <span
                        className={`font-sans font-bold text-2xl sm:text-4xl tracking-tight transition-all group-hover:translate-x-3 ${
                          isActive
                            ? "text-white"
                            : "text-neutral-300 group-hover:text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400" />
                  </motion.button>
                );
              })}
            </div>

            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 pt-6 border-t border-white/10">
              <span>© {new Date().getFullYear()} THOUN SOVANNAREACH</span>
              <span className="mt-2 sm:mt-0">PHNOM PENH, CAMBODIA</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
