import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface IntroLoaderProps {
  onComplete: () => void;
}

const INTRO_DURATION_MS = 5000; // Exactly 5 seconds
const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsOpening(true);
    setTimeout(() => {
      onComplete();
    }, 1380);
  };

  // Fallback: if the network is very slow, start the countdown anyway after 3s
  useEffect(() => {
    const el = videoRef.current;
    if (el && el.readyState >= 2) setIsVideoReady(true);
    const fallback = setTimeout(() => setIsVideoReady(true), 3000);
    return () => clearTimeout(fallback);
  }, []);

  // The 5-second countdown starts only once the video can actually play
  useEffect(() => {
    if (!isVideoReady) return;
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      if (completedRef.current) return;
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / INTRO_DURATION_MS) * 100));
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

  return (
    <div
      onClick={triggerExit}
      className={`intro-shutter-panel-up flex flex-col justify-between text-white p-6 sm:p-10 lg:p-14 select-none ${
        isOpening ? 'is-open pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Glowing Horizontal Light Beam Along the Bottom Edge as the Curtain Pulls Upward (ទាញទៅឡើងលើ) */}
      <div className="intro-shutter-beam-up" aria-hidden="true" />

      {/* ===================================================================
          1. FULL-SCREEN UPLOADED VIDEO BACKGROUND
         =================================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.video
          ref={videoRef}
          src="/intro-loader-video.mp4?v=2"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setIsVideoReady(true)}
          onCanPlay={() => setIsVideoReady(true)}
          initial={{ scale: 1.04, opacity: 0 }}
          animate={isVideoReady ? { scale: 1, opacity: 0.85 } : { scale: 1.04, opacity: 0 }}
          transition={{ duration: 1.0, ease: SMOOTH_EASE }}
          className="w-full h-full object-cover block"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(11, 21, 40, 0.25) 0%, rgba(9, 10, 15, 0.72) 100%)'
          }}
        />
      </div>

      {/* ===================================================================
          2. OUTER PRECISION CORNER RETICLE L-BRACKETS (⌜  ⌝  ⌞  ⌟)
         =================================================================== */}
      <div className="absolute inset-4 sm:inset-8 lg:inset-10 pointer-events-none z-10">
        <span className="absolute top-0 left-0 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-white/50" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-white/50" />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b-[1.5px] border-l-[1.5px] border-white/50" />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-white/50" />
      </div>

      {/* ===================================================================
          3. MINIMAL TOP-RIGHT SKIP BUTTON ONLY
         =================================================================== */}
      <div className="relative z-20 flex items-center justify-end w-full max-w-[1320px] mx-auto">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerExit();
          }}
          className="bg-white/10 hover:bg-[#136f82] text-white/85 hover:text-white border border-white/20 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-3.5 py-1.5 backdrop-blur-md transition-colors cursor-pointer"
          style={{
            clipPath:
              'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
          }}
        >
          SKIP
        </button>
      </div>

      {/* ===================================================================
          4. MINIMAL CENTER SIGNATURE NAME ONLY
         =================================================================== */}
      <div className="relative z-20 my-auto w-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SMOOTH_EASE }}
        >
          <p className="uiverse-brown-mule-txt text-xl sm:text-3xl md:text-4xl m-0 whitespace-nowrap drop-shadow-[0_6px_20px_rgba(0,0,0,0.65)]">
            <span className="font-en-college text-[1.12em]">WANAREACH</span>
            <span> · </span>
            <span className="font-khmer-fasthand text-[1.18em]">ណ្ណារាជ</span>
          </p>
        </motion.div>
      </div>

      {/* ===================================================================
          5. MINIMAL BOTTOM PROGRESS BAR & PERCENTAGE
         =================================================================== */}
      <div className="relative z-20 w-full max-w-md mx-auto px-2 pb-1 flex flex-col items-center">
        <div className="flex items-baseline space-x-1 font-mono mb-2">
          <span
            style={{ fontFamily: "'Bebas Neue', 'Space Grotesk', sans-serif" }}
            className="text-2xl sm:text-3xl font-black text-[#facc15] tabular-nums tracking-[0.06em] leading-none"
          >
            {String(progress).padStart(3, '0')}
          </span>
          <span className="text-xs font-bold text-[#25b2ff]">%</span>
        </div>

        <div
          className="w-full p-[1px] bg-white/25"
          style={{
            clipPath:
              'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)'
          }}
        >
          <div
            className="w-full h-1.5 bg-[#0b1528]/85 overflow-hidden relative"
            style={{
              clipPath:
                'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)'
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-[#136f82] via-[#25b2ff] to-[#facc15] shadow-[0_0_14px_rgba(37,178,255,0.85)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
