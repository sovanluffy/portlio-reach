import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { id: 'hero', label: t('HOME', 'ទំព័រដើម') },
    { id: 'about', label: t('ABOUT', 'អំពីខ្ញុំ') },
    { id: 'skills', label: t('SKILLS', 'ជំនាញ') },
    { id: 'projects', label: t('PROJECTS', 'គម្រោង') },
    { id: 'journey', label: t('EXPERIENCE', 'បទពិសោធន៍') },
    { id: 'education', label: t('EDUCATION', 'ការអប់រំ') },
    { id: 'contact', label: t('CONTACT', 'ទំនាក់ទំនង') }
  ];

  return (
    <footer
      className="w-full bg-[#f4f7f8] text-[#0b1528] border-t border-slate-200/90 px-4 sm:px-8 lg:px-16 py-8 sm:py-10 select-none"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <div className="w-full max-w-[1320px] mx-auto flex flex-col gap-5 md:gap-6">
        {/* Top Row: Brand Identity + Scroll-to-Top Button (Always Cleanly Aligned on Mobile & Desktop) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span
              style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              className="text-2xl sm:text-3xl tracking-[0.03em] text-[#0b1528] uppercase leading-none"
            >
              THOUN SOVANNAREACH
            </span>
            <span
              className="font-khmer-bayon px-2.5 py-0.5 bg-[#facc15] text-[#0b1528] text-[11px] font-bold leading-relaxed"
              style={{
                clipPath:
                  'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
              }}
            >
              ធួន សុវណ្ណារាជ
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 bg-[#136f82] hover:bg-[#0b1528] text-white transition-colors cursor-pointer shrink-0"
            style={{
              clipPath:
                'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
            }}
            title="Scroll to Top"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Row: Clean Responsive Navigation Grid (2-col on mobile, inline row on md+) */}
        <div className="py-4 border-y border-slate-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 sm:grid-cols-4 md:flex md:flex-wrap items-center gap-2 md:gap-6 font-mono text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-slate-600"
          >
            {links.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-left md:text-center px-2.5 py-1.5 md:p-0 bg-white/75 md:bg-transparent border border-slate-200/80 md:border-0 hover:border-[#136f82] hover:text-[#136f82] transition-colors cursor-pointer uppercase"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.1em] text-slate-500 uppercase shrink-0">
            © {new Date().getFullYear()} SOVANNAREACH · PHNOM PENH
          </span>
        </div>
      </div>
    </footer>
  );
};
