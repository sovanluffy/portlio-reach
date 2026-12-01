import React, { useState } from 'react';
import { ZoomIn, FileText } from 'lucide-react';
import cvPortrait from '../assets/images/khmercv.png';
import { useLanguage } from '../context/LanguageContext';

export const CVCardWithImage: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <div
        className="w-full p-[1.5px] bg-slate-300 hover:bg-[#136f82] transition-colors duration-300 shadow-[0_18px_38px_-14px_rgba(11,21,40,0.08)]"
        style={{
          clipPath:
            'polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)'
        }}
      >
        <div
          className="w-full bg-white/95 backdrop-blur-md p-5 sm:p-6"
          style={{
            clipPath:
              'polygon(21px 0, 100% 0, 100% calc(100% - 21px), calc(100% - 21px) 100%, 0 100%, 0 21px)'
          }}
        >
          {/* Card Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-200/90">
            <div className="flex items-center space-x-2 shrink-0">
              <FileText className="w-4 h-4 text-[#136f82] stroke-[2.2] shrink-0" />
              <span className="font-mono text-xs font-bold text-[#0b1528] uppercase tracking-[0.14em]">
                {t('CURRICULUM VITAE', 'ប្រវត្តិរូបសង្ខេប (CV)')}
              </span>
            </div>

            <span
              className="px-2.5 py-0.5 bg-[#facc15] text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap"
              style={{
                clipPath:
                  'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
              }}
            >
              {t('HOVER TO ZOOM', 'ដាក់ព្រួញដើម្បីពង្រីក')}
            </span>
          </div>

          {/* Chamfered CV Thumbnail Preview */}
          <div
            onMouseEnter={() => setShowPreview(true)}
            onMouseLeave={() => setShowPreview(false)}
            onClick={() => setShowPreview((v) => !v)}
            className="group relative p-[1.5px] bg-slate-300 hover:bg-[#136f82] transition-colors duration-300 cursor-zoom-in"
            style={{
              clipPath:
                'polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)'
            }}
          >
            <div
              className="relative overflow-hidden bg-slate-100"
              style={{
                clipPath:
                  'polygon(13px 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%, 0 13px)'
              }}
            >
              <img
                src={cvPortrait}
                alt="Thoun Sovannareach CV"
                className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] block"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#0b1528]/0 group-hover:bg-[#0b1528]/35 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                  <div className="p-2.5 bg-white text-[#0b1528] shadow-md">
                    <ZoomIn className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-white bg-[#0b1528]/90 px-3 py-1 uppercase border border-white/20">
                    VIEW FULL CV
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Full-Screen Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 pointer-events-none bg-[#0b1528]/25 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="p-[2px] bg-[#136f82] shadow-2xl animate-in zoom-in-95 duration-200"
            style={{
              clipPath:
                'polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)'
            }}
          >
            <div
              className="bg-white p-2"
              style={{
                clipPath:
                  'polygon(16.5px 0, 100% 0, 100% calc(100% - 16.5px), calc(100% - 16.5px) 100%, 0 100%, 0 16.5px)'
              }}
            >
              <img
                src={cvPortrait}
                alt="Thoun Sovannareach CV Preview"
                className="max-h-[85vh] max-w-[85vw] w-auto h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
