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

  return (
    <footer
      className="w-full bg-[#f4f7f8] text-[#0b1528] px-6 sm:px-12 lg:px-16 py-10 select-none"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <div className="w-full max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand Identity */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
            className="text-3xl tracking-[0.03em] text-[#0b1528] uppercase leading-none"
          >
            THOUN SOVANNAREACH
          </span>
          <span
            className="px-2.5 py-0.5 bg-[#facc15] text-[#0b1528] font-mono text-[11px] font-bold"
            style={{
              clipPath:
                'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
            }}
          >
            ធួន សុវណ្ណារាជ
          </span>
        </div>

        {/* Center: Clean Monospace Section Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs font-semibold tracking-[0.12em] text-slate-600">
          {[
            { id: 'hero', label: t('HOME', 'ទំព័រដើម') },
            { id: 'about', label: t('ABOUT', 'អំពីខ្ញុំ') },
            { id: 'skills', label: t('SKILLS', 'ជំនាញ') },
            { id: 'projects', label: t('PROJECTS', 'គម្រោង') },
            { id: 'journey', label: t('EXPERIENCE', 'បទពិសោធន៍') },
            { id: 'education', label: t('EDUCATION', 'ការអប់រំ') },
            { id: 'contact', label: t('CONTACT', 'ទំនាក់ទំនង') }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="hover:text-[#136f82] transition-colors cursor-pointer uppercase"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right: Copyright & Chamfered Scroll-to-Top Button */}
        <div className="flex items-center space-x-4">
          <span className="font-mono text-[11px] tracking-[0.08em] text-slate-500">
            © {new Date().getFullYear()} SOVANNAREACH
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 bg-[#136f82] hover:bg-[#0b1528] text-white transition-colors cursor-pointer"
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
      </div>
    </footer>
  );
};
