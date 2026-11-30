import React, { useEffect, useRef } from 'react';

interface HeroAboutPeelStageProps {
  hero: React.ReactNode;
  about: React.ReactNode;
}

export const HeroAboutPeelStage: React.FC<HeroAboutPeelStageProps> = ({ hero, about }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Direct DOM refs for 120fps zero-rerender updates
  const flapPathRef = useRef<SVGPathElement>(null);
  const rightShadowPathRef = useRef<SVGPathElement>(null);
  const leftShadowPathRef = useRef<SVGPathElement>(null);
  const paperGradRef = useRef<SVGLinearGradientElement>(null);
  const rightShadowGradRef = useRef<SVGLinearGradientElement>(null);
  const leftShadowGradRef = useRef<SVGLinearGradientElement>(null);

  useEffect(() => {
    const W = 1440;
    const H = 900;
    const cosA = 0.8660254; // cos(30 deg)
    const sinA = 0.5;       // sin(30 deg)
    const sMax = W * cosA + H * sinA;

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;
    let isLooping = false;

    const computeTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        targetP = 0;
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      targetP = scrolled / totalScrollable;
    };

    const applyFrame = (p: number) => {
      const heroEl = heroLayerRef.current;
      const aboutEl = aboutLayerRef.current;
      const svgEl = svgRef.current;
      if (!heroEl || !aboutEl || !svgEl) return;

      // Fast & clean bounds
      if (p <= 0.001) {
        heroEl.style.display = 'block';
        heroEl.style.clipPath = 'none';
        (heroEl.style as unknown as Record<string, string>).webkitClipPath = 'none';
        heroEl.style.pointerEvents = 'auto';
        aboutEl.style.pointerEvents = 'none';
        svgEl.style.display = 'none';
        return;
      }

      if (p >= 0.998) {
        heroEl.style.display = 'none';
        heroEl.style.pointerEvents = 'none';
        aboutEl.style.pointerEvents = 'auto';
        svgEl.style.display = 'none';
        return;
      }

      heroEl.style.display = 'block';
      svgEl.style.display = 'block';
      heroEl.style.pointerEvents = p < 0.5 ? 'auto' : 'none';
      aboutEl.style.pointerEvents = p >= 0.5 ? 'auto' : 'none';

      // Smooth ease-out curve for snappy feel
      const easedP = 1 - Math.pow(1 - p, 1.35);
      const s = easedP * sMax * 1.05;

      // Intersections P_top and P_bot of fold line: (W - x)*cosA + (H - y)*sinA = s
      let pTopX = W;
      let pTopY = H;
      if (s <= H * sinA) {
        pTopX = W;
        pTopY = H - s / sinA;
      } else {
        pTopX = Math.max(-W * 0.45, W - (s - H * sinA) / cosA);
        pTopY = 0;
      }

      let pBotX = W;
      let pBotY = H;
      if (s <= W * cosA) {
        pBotX = W - s / cosA;
        pBotY = H;
      } else {
        pBotX = 0;
        pBotY = Math.max(-H * 0.45, H - (s - W * cosA) / sinA);
      }

      const fx = pBotX - pTopX;
      const fy = pBotY - pTopY;
      const foldLen = Math.hypot(fx, fy) || 1;

      // Unit normal pointing up-left (toward unpeeled Hero)
      const nx = -fy / foldLen;
      const ny = fx / foldLen;

      // Reflected 90-deg corner Tip
      const uAlong = 0.695;
      const uPerp = 0.458;
      const tipX = pTopX + uAlong * fx + uPerp * foldLen * nx;
      const tipY = pTopY + uAlong * fy + uPerp * foldLen * ny;

      const creaseX = pTopX + uAlong * fx;
      const creaseY = pTopY + uAlong * fy;

      // Smooth rolled-cylinder S-curve at the bottom edge
      const preBotX = tipX + (pBotX - tipX) * 0.68;
      const preBotY = tipY + (pBotY - tipY) * 0.68;
      const ctrl1X = tipX + (pBotX - tipX) * 0.88 + nx * (foldLen * 0.055);
      const ctrl1Y = tipY + (pBotY - tipY) * 0.88 + ny * (foldLen * 0.055);
      const ctrl2X = pBotX - fx * 0.035 + nx * (foldLen * 0.025);
      const ctrl2Y = pBotY - fy * 0.035 + ny * (foldLen * 0.025);

      const flapD = `M ${pTopX.toFixed(1)} ${pTopY.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${preBotX.toFixed(1)} ${preBotY.toFixed(1)} C ${ctrl1X.toFixed(1)} ${ctrl1Y.toFixed(1)}, ${ctrl2X.toFixed(1)} ${ctrl2Y.toFixed(1)}, ${pBotX.toFixed(1)} ${pBotY.toFixed(1)} L ${pTopX.toFixed(1)} ${pTopY.toFixed(1)} Z`;

      // Hardware-accelerated gradient shadow cast onto About Me (right of crease)
      const rShadowW = Math.min(foldLen * 0.13, 130);
      const rightShadowD = `M ${pTopX.toFixed(1)} ${pTopY.toFixed(1)} L ${pBotX.toFixed(1)} ${pBotY.toFixed(1)} L ${(pBotX - nx * rShadowW).toFixed(1)} ${(pBotY - ny * rShadowW).toFixed(1)} L ${(pTopX - nx * rShadowW).toFixed(1)} ${(pTopY - ny * rShadowW).toFixed(1)} Z`;

      // Hardware-accelerated gradient shadow cast onto Hero (under left of flap, zero SVG filter lag!)
      const lShadowW = Math.min(foldLen * 0.56, 540);
      const leftShadowD = `M ${pTopX.toFixed(1)} ${pTopY.toFixed(1)} L ${pBotX.toFixed(1)} ${pBotY.toFixed(1)} L ${(pBotX + nx * lShadowW).toFixed(1)} ${(pBotY + ny * lShadowW).toFixed(1)} L ${(pTopX + nx * lShadowW).toFixed(1)} ${(pTopY + ny * lShadowW).toFixed(1)} Z`;

      if (flapPathRef.current) flapPathRef.current.setAttribute('d', flapD);
      if (rightShadowPathRef.current) rightShadowPathRef.current.setAttribute('d', rightShadowD);
      if (leftShadowPathRef.current) leftShadowPathRef.current.setAttribute('d', leftShadowD);

      if (paperGradRef.current) {
        paperGradRef.current.setAttribute('x1', tipX.toFixed(1));
        paperGradRef.current.setAttribute('y1', tipY.toFixed(1));
        paperGradRef.current.setAttribute('x2', creaseX.toFixed(1));
        paperGradRef.current.setAttribute('y2', creaseY.toFixed(1));
      }

      if (rightShadowGradRef.current) {
        rightShadowGradRef.current.setAttribute('x1', creaseX.toFixed(1));
        rightShadowGradRef.current.setAttribute('y1', creaseY.toFixed(1));
        rightShadowGradRef.current.setAttribute('x2', (creaseX - nx * rShadowW).toFixed(1));
        rightShadowGradRef.current.setAttribute('y2', (creaseY - ny * rShadowW).toFixed(1));
      }

      if (leftShadowGradRef.current) {
        leftShadowGradRef.current.setAttribute('x1', creaseX.toFixed(1));
        leftShadowGradRef.current.setAttribute('y1', creaseY.toFixed(1));
        leftShadowGradRef.current.setAttribute('x2', (creaseX + nx * lShadowW).toFixed(1));
        leftShadowGradRef.current.setAttribute('y2', (creaseY + ny * lShadowW).toFixed(1));
      }

      // Update Hero CSS clip-path directly
      const topXPct = ((pTopX / W) * 100).toFixed(2);
      const topYPct = ((pTopY / H) * 100).toFixed(2);
      const botXPct = ((pBotX / W) * 100).toFixed(2);
      const botYPct = ((pBotY / H) * 100).toFixed(2);

      const pts: string[] = ['0% 0%'];
      if (pTopY === 0) {
        pts.push(`${topXPct}% 0%`);
      } else {
        pts.push('100% 0%');
        pts.push(`100% ${topYPct}%`);
      }
      if (pBotY === H) {
        pts.push(`${botXPct}% 100%`);
        pts.push('0% 100%');
      } else {
        pts.push(`0% ${botYPct}%`);
      }
      const clipStr = `polygon(${pts.join(', ')})`;
      heroEl.style.clipPath = clipStr;
      (heroEl.style as unknown as Record<string, string>).webkitClipPath = clipStr;
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) > 0.0004) {
        // Fast, silky-smooth spring lerp (0.24 factor = responsive yet zero stutter)
        currentP += diff * 0.24;
        applyFrame(currentP);
        rafId = requestAnimationFrame(tick);
      } else {
        currentP = targetP;
        applyFrame(currentP);
        isLooping = false;
      }
    };

    const onScrollOrResize = () => {
      computeTarget();
      if (!isLooping) {
        isLooping = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentP = targetP;
    applyFrame(currentP);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: '175vh' }}
    >
      {/* Top anchor for #hero */}
      <div id="hero-top-anchor" className="absolute top-0 left-0 w-full h-px pointer-events-none" />

      {/* Bottom anchor for #about (at end of fast 75vh peel zone) */}
      <div
        id="about-peel-anchor"
        className="absolute left-0 w-full h-px pointer-events-none"
        style={{ top: '75vh' }}
      />

      {/* Sticky 100vh Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-white">
        {/* 1. BOTTOM LAYER: ABOUT ME */}
        <div
          ref={aboutLayerRef}
          className="absolute inset-0 w-full h-full z-10"
          style={{ pointerEvents: 'none' }}
        >
          {about}
        </div>

        {/* 2. TOP LAYER: HERO */}
        <div
          ref={heroLayerRef}
          className="absolute inset-0 w-full h-full z-20 will-change-[clip-path]"
        >
          {hero}
        </div>

        {/* 3. GPU-ACCELERATED 3D PAPER CURL OVERLAY (Zero SVG Filter Blur Lag!) */}
        <svg
          ref={svgRef}
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{ display: 'none' }}
          className="absolute inset-0 w-full h-full z-30 pointer-events-none"
        >
          <defs>
            {/* 3D Cylindrical Paper Backside Shading */}
            <linearGradient
              ref={paperGradRef}
              id="peel-paper-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="100"
            >
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="35%" stopColor="#e4e4e7" />
              <stop offset="68%" stopColor="#f4f4f5" />
              <stop offset="85%" stopColor="#ffffff" />
              <stop offset="95%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#a1a1aa" />
            </linearGradient>

            {/* Cast Shadow onto Revealed White About Section */}
            <linearGradient
              ref={rightShadowGradRef}
              id="peel-right-shadow"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="100"
            >
              <stop offset="0%" stopColor="rgba(0, 0, 0, 0.3)" />
              <stop offset="38%" stopColor="rgba(0, 0, 0, 0.11)" />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
            </linearGradient>

            {/* Cast Shadow onto Hero Section under Flap (Pure Gradient, No Laggy feDropShadow!) */}
            <linearGradient
              ref={leftShadowGradRef}
              id="peel-left-shadow"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="100"
            >
              <stop offset="0%" stopColor="rgba(0, 0, 0, 0.35)" />
              <stop offset="65%" stopColor="rgba(0, 0, 0, 0.16)" />
              <stop offset="88%" stopColor="rgba(0, 0, 0, 0.04)" />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
            </linearGradient>
          </defs>

          {/* Right Crease Shadow onto About Me */}
          <path ref={rightShadowPathRef} fill="url(#peel-right-shadow)" />

          {/* Left Ambient Cast Shadow onto Hero */}
          <path ref={leftShadowPathRef} fill="url(#peel-left-shadow)" />

          {/* 3D Curled Paper Flap */}
          <path ref={flapPathRef} fill="url(#peel-paper-gradient)" />
        </svg>
      </div>
    </div>
  );
};
