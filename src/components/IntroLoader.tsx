import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface IntroLoaderProps {
  onComplete: () => void;
  onVideoReady?: () => void;
  onStartOpening?: () => void;
}

const INTRO_DURATION_MS = 2000; // Exactly 2 seconds
const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const IntroLoader: React.FC<IntroLoaderProps> = ({
  onComplete,
  onVideoReady,
  onStartOpening
}) => {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const welcomeAudioRef = useRef<HTMLAudioElement | null>(null);
  const completedRef = useRef(false);

  const stopWelcomeAudio = () => {
    if (welcomeAudioRef.current) {
      try {
        welcomeAudioRef.current.pause();
        welcomeAudioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
      welcomeAudioRef.current = null;
    }
  };

  const triggerExit = (fromSkip = false) => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (fromSkip) {
      stopWelcomeAudio();
    }
    setIsOpening(true);
    onStartOpening?.();
    setTimeout(() => {
      onComplete();
    }, 960);
  };

  // Auto-play "Welcome to Thoun Sovannareach's portfolio." during the IntroLoader
  useEffect(() => {
    const audio = new Audio('/intro-welcome.mp3');
    audio.volume = 1.0;
    audio.autoplay = true;
    welcomeAudioRef.current = audio;

    let started = false;

    const tryPlay = () => {
      if (started || !welcomeAudioRef.current) return;
      const p = welcomeAudioRef.current.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          started = true;
        }).catch(() => {
          // Browser blocked unmuted autoplay until first user gesture
        });
      }
    };

    tryPlay();

    // Unlock audio immediately on the user's very first tap, click, or key press
    const unlock = () => {
      tryPlay();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Fallback: if the network is very slow, start the countdown anyway after 3s
  useEffect(() => {
    const el = videoRef.current;
    if (el && el.readyState >= 2) setIsVideoReady(true);
    const fallback = setTimeout(() => setIsVideoReady(true), 3000);
    return () => clearTimeout(fallback);
  }, []);

  // The 2-second countdown starts only once the video can actually play
  useEffect(() => {
    if (!isVideoReady) return;
    // Notify parent so Hero background video can preload cleanly during the intro
    onVideoReady?.();
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      if (completedRef.current) return;
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / INTRO_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed < INTRO_DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVideoReady]);

  const displayPercent = String(Math.round(progress)).padStart(3, '0');

  return (
    <div
      onClick={() => triggerExit(false)}
      className={`intro-zoom-stage flex flex-col justify-between text-white p-5 sm:p-10 lg:p-14 select-none ${
        isOpening ? 'is-open pointer-events-none' : 'cursor-pointer'
      }`}
      style={{
        background: 'radial-gradient(ellipse at center, #13221c 0%, #090a0f 100%)'
      }}
    >
      {/* ===================================================================
          1. RESPONSIVE FULL-FRAME VIDEO:
             - On Mobile (< md): object-contain so 100% of the landscape scene
               (person + laptop computer) is visible with zero cropping!
             - On Desktop (md+): full-screen object-cover!
         =================================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <motion.video
          ref={videoRef}
          src="https://v1.pinimg.com/videos/iht/expMp4/98/cb/33/98cb336aab991acd149633bedc22a3ca_720w.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setIsVideoReady(true)}
          onCanPlay={() => setIsVideoReady(true)}
          initial={{ scale: 1.03, opacity: 0 }}
          animate={isVideoReady ? { scale: 1, opacity: 0.95 } : { scale: 1.03, opacity: 0 }}
          transition={{ duration: 0.75, ease: SMOOTH_EASE }}
          className="w-full h-auto max-h-full md:h-full object-contain md:object-cover object-center block"
        />

        {/* Soft Top & Bottom Vignette Scrims */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,10,15,0.45) 0%, rgba(9,10,15,0.04) 28%, rgba(9,10,15,0.08) 68%, rgba(9,10,15,0.88) 100%)'
          }}
        />
      </div>

      {/* ===================================================================
          2. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
         =================================================================== */}
      <div className="absolute inset-3.5 sm:inset-7 lg:inset-10 pointer-events-none z-10">
        <span className="absolute top-0 left-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-t-[1.5px] border-l-[1.5px] border-white/55" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-t-[1.5px] border-r-[1.5px] border-white/55" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-b-[1.5px] border-l-[1.5px] border-white/55" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-b-[1.5px] border-r-[1.5px] border-white/55" />
      </div>

      {/* ===================================================================
          3. MINIMAL TOP-RIGHT SKIP BUTTON
         =================================================================== */}
      <div className="relative z-20 flex items-center justify-end w-full max-w-[1320px] mx-auto pt-1 pr-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerExit(true);
          }}
          className="bg-[#0b1528]/65 hover:bg-[#136f82] text-white/90 hover:text-white border border-white/25 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-3.5 py-1.5 backdrop-blur-md transition-colors cursor-pointer"
          style={{
            clipPath:
              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
          }}
        >
          SKIP
        </button>
      </div>

      {/* ===================================================================
          4. BOTTOM CLEAN HUD BLOCK (Bright Signature + Smooth GPU Progress Bar)
         =================================================================== */}
      <div
        className={`relative z-20 w-full max-w-md mx-auto px-3 sm:px-4 pb-3 sm:pb-4 flex flex-col items-center transition-all duration-500 ease-out ${
          isOpening ? 'opacity-0 translate-y-3 scale-95' : 'opacity-100 translate-y-0 scale-100'
        }`}
      >
        {/* High-Contrast Bright White & Gold Shimmering Signature Name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SMOOTH_EASE }}
          className="mb-3 sm:mb-4 text-center"
        >
          <p className="uiverse-brown-mule-txt is-dark-section text-base sm:text-2xl md:text-3xl m-0 whitespace-nowrap drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            <span className="font-en-college text-[1.08em]">WANAREACH</span>
            <span> · </span>
            <span className="font-khmer-fasthand text-[1.14em]">ណ្ណារាជ</span>
          </p>
        </motion.div>

        {/* Counter Row */}
        <div className="w-full flex items-baseline justify-end space-x-1 font-mono mb-1.5">
          <span
            style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
            className="text-xl sm:text-2xl font-black text-[#facc15] tabular-nums tracking-[0.06em] leading-none"
          >
            {displayPercent}
          </span>
          <span className="text-[11px] font-bold text-[#25b2ff]">%</span>
        </div>

        {/* 120fps GPU scaleX Progress Bar */}
        <div
          className="w-full p-[1px] bg-white/30"
          style={{
            clipPath:
              'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
          }}
        >
          <div
            className="w-full h-1.5 bg-[#0b1528]/90 overflow-hidden relative"
            style={{
              clipPath:
                'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)'
            }}
          >
            <div
              className="w-full h-full origin-left bg-gradient-to-r from-[#136f82] via-[#25b2ff] to-[#facc15] shadow-[0_0_12px_rgba(37,178,255,0.85)] will-change-transform"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
