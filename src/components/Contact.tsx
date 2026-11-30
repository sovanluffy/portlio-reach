import React, { useState } from 'react';
import { CVCardWithImage } from './CVCardWithImage';
import { Send, CheckCircle2, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CONTACT_EMAIL = 'sovannareach.thoun@gmail.com';

export const Contact: React.FC = () => {
  const { lang, t } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subjectLine = formData.subject
      ? formData.subject
      : `Portfolio inquiry from ${formData.name}`;

    const bodyLines = [
      formData.message,
      '',
      '---',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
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
            {t("LET'S BUILD SOMETHING", 'ទំនាក់ទំនងការងារ')}
          </h2>

          <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#136f82] uppercase">
              {t('GET IN TOUCH', 'ភ្ជាប់ទំនាក់ទំនងជាមួយខ្ញុំ')}
            </span>
            <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-slate-500 uppercase mt-0.5">
              {t('AVAILABLE FOR PROJECTS & ROLES', 'បើកទទួលគម្រោង និងឱកាសការងារ')}
            </span>
          </div>
        </div>

        {/* =======================================================================
            3. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
           ======================================================================= */}
        <div className="relative w-full px-3 sm:px-8 lg:px-10 py-8 sm:py-10">
          {/* 4 Corner Reticle L-Brackets */}
          <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-slate-500 pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-slate-500 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* LEFT COLUMN: CV Card with Image (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <CVCardWithImage />
            </div>

            {/* RIGHT COLUMN: Chamfered Architectural Contact Form Card (7 cols) */}
            <div className="lg:col-span-7 flex flex-col">
              <div
                className="w-full h-full p-[1.5px] bg-slate-300 shadow-[0_18px_38px_-14px_rgba(11,21,40,0.08)]"
                style={{
                  clipPath:
                    'polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)'
                }}
              >
                <div
                  className="w-full h-full bg-white/95 backdrop-blur-md p-6 sm:p-8 lg:p-9 flex flex-col justify-between"
                  style={{
                    clipPath:
                      'polygon(21px 0, 100% 0, 100% calc(100% - 21px), calc(100% - 21px) 100%, 0 100%, 0 21px)'
                  }}
                >
                  <div>
                    {/* Form Top Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-200/90">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-[#136f82] stroke-[2.2]" />
                        <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#0b1528] uppercase">
                          {t('DIRECT MESSAGE DISPATCH', 'ផ្ញើសារទំនាក់ទំនងផ្ទាល់')}
                        </span>
                      </div>

                      <span
                        className="px-3 py-1 bg-[#facc15] text-[#0b1528] font-mono text-[10px] font-bold tracking-[0.12em] uppercase"
                        style={{
                          clipPath:
                            'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
                        }}
                      >
                        {t('RESPONSE < 24H', 'ឆ្លើយតប < ២៤ ម៉ោង')}
                      </span>
                    </div>

                    {/* Subtitle & Direct Contact Info Bar */}
                    <div className="mb-6">
                      <h3
                        style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
                        className={`${
                          lang === 'km'
                            ? 'text-[24px] sm:text-[28px] leading-[1.55]'
                            : 'text-[32px] sm:text-[38px] leading-[0.98]'
                        } font-black tracking-[0.02em] text-[#0b1528] uppercase mb-2`}
                      >
                        {t('START A CONVERSATION', 'ចាប់ផ្តើមការសន្ទនា')}
                      </h3>
                      <p className="text-[14.5px] text-slate-600 leading-[1.6]">
                        {t(
                          'Have an idea, a web or mobile project, or a software engineering opportunity? Fill out the form below or email me directly.',
                          'មានគំនិតគម្រោងគេហទំព័រ កម្មវិធីទូរស័ព្ទ ឬឱកាសការងារផ្នែកអភិវឌ្ឍន៍កម្មវិធីមែនទេ? សូមបំពេញទម្រង់ខាងក្រោម ឬផ្ញើអ៊ីមែលមកខ្ញុំផ្ទាល់។'
                        )}
                      </p>

                      {/* 2-Column Direct Contact Metadata Strip */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3.5 px-4 mt-4 bg-[#f8fafb] border border-slate-200/90">
                        <div className="flex items-center space-x-2.5 min-w-0">
                          <Mail className="w-4 h-4 text-[#136f82] shrink-0" />
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-mono text-xs font-semibold text-[#0b1528] hover:text-[#136f82] truncate transition-colors"
                          >
                            {CONTACT_EMAIL}
                          </a>
                        </div>
                        <div className="flex items-center space-x-2.5">
                          <MapPin className="w-4 h-4 text-[#136f82] shrink-0" />
                          <span className="font-mono text-xs font-medium text-slate-600">
                            Phnom Penh, Cambodia
                          </span>
                        </div>
                      </div>
                    </div>

                    {formSubmitted ? (
                      <div className="py-10 px-4 text-center space-y-4 bg-[#f8fafb] border border-slate-200/90">
                        <div className="w-12 h-12 bg-[#136f82]/10 border border-[#136f82]/30 flex items-center justify-center mx-auto text-[#136f82]">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h4
                          style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
                          className="text-3xl tracking-wide text-[#0b1528] uppercase"
                        >
                          OPENING YOUR EMAIL CLIENT...
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                          Thank you, <span className="font-semibold text-[#0b1528]">{formData.name}</span>. Your mail app should now be open with your message ready to send. You can also reach me directly at{' '}
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-mono font-semibold text-[#136f82] underline"
                          >
                            {CONTACT_EMAIL}
                          </a>
                          .
                        </p>
                        <div className="pt-2 flex justify-center">
                          <button
                            type="button"
                            onClick={() => {
                              setFormSubmitted(false);
                              setFormData({ name: '', email: '', subject: '', message: '' });
                            }}
                            className="bg-[#136f82] hover:bg-[#0e5a6a] text-white font-mono text-xs font-semibold tracking-[0.12em] uppercase px-5 py-2.5 transition-colors cursor-pointer"
                            style={{
                              clipPath:
                                'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)'
                            }}
                          >
                            SEND ANOTHER MESSAGE
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 mb-1.5 uppercase">
                              {t('YOUR NAME *', 'ឈ្មោះរបស់អ្នក *')}
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder={t('e.g. Sokha Chhay', 'ឧ. សុខា ឆៃ')}
                              className="w-full px-3.5 py-2.5 bg-[#f8fafb] border border-slate-300 focus:border-[#136f82] focus:bg-white text-[13.5px] text-[#0b1528] placeholder:text-slate-400 focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block font-mono text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 mb-1.5 uppercase">
                              {t('YOUR EMAIL *', 'អ៊ីមែលរបស់អ្នក *')}
                            </label>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="name@company.com"
                              className="w-full px-3.5 py-2.5 bg-[#f8fafb] border border-slate-300 focus:border-[#136f82] focus:bg-white text-[13.5px] text-[#0b1528] placeholder:text-slate-400 focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 mb-1.5 uppercase">
                            {t('SUBJECT / PROJECT TOPIC', 'ប្រធានបទ / គម្រោង')}
                          </label>
                          <input
                            type="text"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            placeholder={t('e.g. Web or Mobile App Collaboration / Software Developer Role', 'ឧ. គម្រោងបង្កើតគេហទំព័រ ឬកម្មវិធីទូរស័ព្ទ')}
                            className="w-full px-3.5 py-2.5 bg-[#f8fafb] border border-slate-300 focus:border-[#136f82] focus:bg-white text-[13.5px] text-[#0b1528] placeholder:text-slate-400 focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 mb-1.5 uppercase">
                            {t('MESSAGE / PROJECT SCOPE *', 'សារលម្អិតអំពីគម្រោង *')}
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder={t('Tell me about your project idea, timeline, or open role...', 'សូមរៀបរាប់អំពីគម្រោង ឬការងារដែលអ្នកចង់ពិភាក្សា...')}
                            className="w-full px-3.5 py-2.5 bg-[#f8fafb] border border-slate-300 focus:border-[#136f82] focus:bg-white text-[13.5px] text-[#0b1528] placeholder:text-slate-400 focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        {/* Bottom Action Bar */}
                        <div className="pt-3 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-mono text-xs font-medium tracking-[0.12em] text-slate-500 hover:text-[#136f82] uppercase border-b border-slate-300 hover:border-[#136f82] pb-0.5 inline-flex items-center space-x-1 transition-colors order-2 sm:order-1"
                          >
                            <span>{t('OR EMAIL DIRECTLY', 'ឬផ្ញើអ៊ីមែលផ្ទាល់')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>

                          <button
                            type="submit"
                            className="w-full sm:w-auto order-1 sm:order-2 group bg-[#136f82] hover:bg-[#0e5a6a] text-white font-mono text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3.5 flex items-center justify-center space-x-2.5 transition-colors cursor-pointer"
                            style={{
                              clipPath:
                                'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
                            }}
                          >
                            <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            <span>{t('DISPATCH MESSAGE', 'ផ្ញើសារឥឡូវនេះ')}</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
