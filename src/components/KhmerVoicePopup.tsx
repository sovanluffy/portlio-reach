import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { khmerStoryVoice, VoiceLang } from '../utils/khmerStoryVoice';
import { useLanguage } from '../context/LanguageContext';

interface KhmerVoicePopupProps {
  /** Triggers auto-play as soon as the Hero section opens */
  autoStart: boolean;
}

export const KhmerVoicePopup: React.FC<KhmerVoicePopupProps> = ({ autoStart }) => {
  const { lang } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceLang, setVoiceLang] = useState<VoiceLang>(lang);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hasTriggeredRef = useRef(false);

  // Keep popup synced with global story voice state
  useEffect(() => {
    return khmerStoryVoice.subscribe((speaking, activeVoiceLang) => {
      setIsPlaying(speaking);
      setVoiceLang(activeVoiceLang);
      if (speaking) {
        setAutoplayBlocked(false);
        setDismissed(false);
      }
    });
  }, []);

  // Auto-play story voice when Hero section first opens
  useEffect(() => {
    if (!autoStart || hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    let retryOnInteract: (() => void) | null = null;
    const initialVoiceLang: VoiceLang = lang;

    khmerStoryVoice.speakFullStory(initialVoiceLang, {
      onStart: () => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      },
      onBlocked: () => {
        setAutoplayBlocked(true);

        retryOnInteract = () => {
          if (retryOnInteract) {
            window.removeEventListener('pointerdown', retryOnInteract);
            window.removeEventListener('keydown', retryOnInteract);
            retryOnInteract = null;
          }
          khmerStoryVoice.speakFullStory(initialVoiceLang, {
            onStart: () => {
              setIsPlaying(true);
              setAutoplayBlocked(false);
            }
          });
        };

        window.addEventListener('pointerdown', retryOnInteract, { once: true });
        window.addEventListener('keydown', retryOnInteract, { once: true });
      }
    });

    return () => {
      if (retryOnInteract) {
        window.removeEventListener('pointerdown', retryOnInteract);
        window.removeEventListener('keydown', retryOnInteract);
      }
    };
  }, [autoStart, lang]);

  const handleTurnOff = (e: React.MouseEvent) => {
    e.stopPropagation();
    khmerStoryVoice.stop();
    setIsPlaying(false);
    setAutoplayBlocked(false);
    setDismissed(true);
  };

  const handlePlayLang = (e: React.MouseEvent, targetLang: VoiceLang) => {
    e.stopPropagation();
    setDismissed(false);
    setAutoplayBlocked(false);
    setVoiceLang(targetLang);
    khmerStoryVoice.speakFullStory(targetLang, {
      onStart: () => setIsPlaying(true)
    });
  };

  const showPopup = !dismissed && (isPlaying || autoplayBlocked);

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          key="story-voice-popup"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.94 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[70] select-none"
        >
          <div
            className="p-[1.5px] bg-gradient-to-r from-[#25b2ff] via-[#facc15] to-[#136f82] shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            style={{
              clipPath:
                'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)'
            }}
          >
            <div
              className="bg-[#0b1528]/95 backdrop-blur-md text-white px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2.5 sm:space-x-3"
              style={{
                clipPath:
                  'polygon(11px 0, 100% 0, 100% calc(100% - 11px), calc(100% - 11px) 100%, 0 100%, 0 11px)'
              }}
            >
              {/* Animated Equalizer Bars / Speaker Icon */}
              {isPlaying ? (
                <span className="flex items-end space-x-[2.5px] h-4 shrink-0" aria-hidden="true">
                  <span className="w-[2.5px] h-3.5 bg-[#facc15] rounded-full animate-pulse" />
                  <span className="w-[2.5px] h-2 bg-[#25b2ff] rounded-full animate-pulse delay-75" />
                  <span className="w-[2.5px] h-4 bg-[#facc15] rounded-full animate-pulse delay-150" />
                  <span className="w-[2.5px] h-2.5 bg-[#25b2ff] rounded-full animate-pulse delay-200" />
                </span>
              ) : (
                <Volume2 className="w-4 h-4 text-[#facc15] shrink-0" />
              )}

              {/* Status Label */}
              <div className="flex flex-col leading-tight">
                <span className="font-khmer-bayon text-[11.5px] sm:text-[12.5px] text-white whitespace-nowrap">
                  {voiceLang === 'km'
                    ? isPlaying
                      ? 'កំពុងអានរឿងរ៉ាវខ្ញុំ (ខ្មែរ)'
                      : 'ស្តាប់រឿងរ៉ាវខ្ញុំ'
                    : isPlaying
                    ? 'MY STORY (ENGLISH)'
                    : 'LISTEN TO MY STORY'}
                </span>
                <span className="font-mono text-[9px] tracking-[0.12em] text-[#25b2ff] uppercase">
                  {isPlaying ? 'VOICE ON' : 'TAP TO PLAY'}
                </span>
              </div>

              {/* Quick EN | ខ្មែរ Voice Language Switcher inside Popup */}
              <div className="inline-flex items-center border border-white/25 overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={(e) => handlePlayLang(e, 'en')}
                  className={`lang-en-pill font-mono px-2 py-1 text-[9.5px] font-bold tracking-[0.06em] transition-colors cursor-pointer ${
                    voiceLang === 'en' && isPlaying
                      ? 'bg-[#25b2ff] text-[#0b1528]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={(e) => handlePlayLang(e, 'km')}
                  className={`font-khmer-bayon px-2 py-1 text-[9.5px] font-bold transition-colors cursor-pointer ${
                    voiceLang === 'km' && isPlaying
                      ? 'bg-[#25b2ff] text-[#0b1528]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  ខ្មែរ
                </button>
              </div>

              {/* OFF / CLOSE Action Button */}
              {isPlaying ? (
                <button
                  type="button"
                  onClick={handleTurnOff}
                  className="bg-[#facc15] hover:bg-white text-[#0b1528] font-mono text-[10px] sm:text-[10.5px] font-extrabold tracking-[0.1em] uppercase px-2.5 sm:px-3 py-1.5 flex items-center space-x-1 transition-colors cursor-pointer shrink-0"
                  style={{
                    clipPath:
                      'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
                  }}
                >
                  <VolumeX className="w-3.5 h-3.5 stroke-[2.4]" />
                  <span>OFF</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleTurnOff}
                  className="p-1 text-white/60 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Close voice popup"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
