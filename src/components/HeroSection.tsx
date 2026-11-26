import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import confetti from 'canvas-confetti';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Music, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useMediaAssetCheck } from '../hooks/useMediaAssetCheck';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MagneticButton } from './MagneticButton';
import { FashionArtwork } from './FashionArtwork';

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  kind: 'heart' | 'sparkle' | 'dot';
  size: number;
  dx: number;
  dy: number;
}

const getEnergyStatusLabel = (energy: number, isBooming: boolean) => {
  if (isBooming || energy >= 99) return 'BOOM';
  if (energy >= 65) return 'On fire';
  if (energy >= 30) return 'Groove';
  return 'Warm up';
};

const HERO_DEFAULT_MODEL_IMG = '/src/assets/images/hero_fashion_model_1795714892336.jpg';

const HeroModelPlaceholder: React.FC<{
  isDancing: boolean;
  energy: number;
  reducedMotion: boolean;
}> = ({ isDancing, energy, reducedMotion }) => {
  const danceSpeed = Math.max(0.42, 0.88 - (energy / 100) * 0.36);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      animate={
        reducedMotion
          ? {}
          : isDancing
            ? {
                y: [0, -10, -2, -12, 0],
                rotate: [0, -2.2, 2.0, -1.6, 0],
                scale: [1, 1.024, 1.008, 1.028, 1],
              }
            : {
                y: [0, -3, 0],
                rotate: [0, 0.3, 0],
                scale: [1, 1.005, 1],
              }
      }
      transition={
        isDancing
          ? { duration: danceSpeed, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative w-full h-full flex items-end justify-center select-none pointer-events-none"
    >
      {!imgFailed ? (
        <div
          className="relative h-[92%] max-h-[530px] w-[300px] sm:w-[360px] lg:w-[400px] rounded-t-[190px] overflow-hidden shadow-[0_24px_48px_rgba(72,49,40,0.18)] border-x border-t border-white/40"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
          }}
        >
          <img
            src={HERO_DEFAULT_MODEL_IMG}
            alt={`${STORE_CONFIG.brandName} fashion model`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              isDancing ? 'opacity-25' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(255,244,238,0.85) 0%, transparent 70%)',
            }}
          />
        </div>
      ) : (
        <div className="w-[300px] h-[420px] rounded-t-full bg-gradient-to-b from-[#DFCBB8] to-[#EADBCB]" />
      )}
    </motion.div>
  );
};

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const reducedMotion = usePrefersReducedMotion();

  const hasIdleImg = useMediaAssetCheck(STORE_CONFIG.heroAssets.idleImage, 'image');
  const hasDanceVid = useMediaAssetCheck(STORE_CONFIG.heroAssets.danceVideo, 'video');
  const hasAudioTrack = useMediaAssetCheck(STORE_CONFIG.heroAssets.audioTrack, 'audio');

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDancing, setIsDancing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [energy, setEnergy] = useState(0);
  const [boomCount, setBoomCount] = useState(0);
  const [isBooming, setIsBooming] = useState(false);
  const [isHoveringHero, setIsHoveringHero] = useState(false);
  const [particles, setParticles] = useState<SparkleParticle[]>([]);

  // Audio player state (muted / paused by default)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [showAudioNote, setShowAudioNote] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stopTimeoutRef = useRef<number | null>(null);
  const boomLockRef = useRef(false);
  const lastCursorRef = useRef<{ x: number; y: number } | null>(null);
  const lastParticleTimeRef = useRef(0);
  const lastBeatCheckRef = useRef(-1);
  const isDancingRef = useRef(false);

  // Cursor motion values for custom cursor & parallax
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useSpring(cursorX, { stiffness: 180, damping: 22 });
  const trailY = useSpring(cursorY, { stiffness: 180, damping: 22 });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(normX, [-1, 1], [-18, 18]), {
    stiffness: 120,
    damping: 20,
  });
  const parallaxY = useSpring(useTransform(normY, [-1, 1], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(normX, [-1, 1], [-6, 6]), {
    stiffness: 140,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(normY, [-1, 1], [4, -4]), {
    stiffness: 140,
    damping: 22,
  });

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    isDancingRef.current = isDancing;
  }, [isDancing]);

  // Sync HTML5 video playback when dance state changes
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasDanceVid) return;
    if (isDancing) {
      vid.play().catch(() => {
        // Autoplay may be blocked; fail silently
      });
    } else {
      vid.pause();
    }
  }, [isDancing, hasDanceVid]);

  // Trigger party popper BOOM moment
  const triggerBoom = useCallback(() => {
    if (boomLockRef.current) return;
    boomLockRef.current = true;
    setIsBooming(true);
    setBoomCount((c) => c + 1);
    setEnergy(0);

    // Fire twin party poppers from bottom-left and bottom-right corners
    const palette = ['#A85D66', '#F3E3E0', '#E5B869', '#EADBCB', '#FFFFFF'];

    if (!reducedMotion) {
      confetti({
        particleCount: 55,
        angle: 62,
        spread: 68,
        startVelocity: 58,
        origin: { x: 0.06, y: 0.94 },
        colors: palette,
        ticks: 220,
        scalar: 1.05,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 55,
        angle: 118,
        spread: 68,
        startVelocity: 58,
        origin: { x: 0.94, y: 0.94 },
        colors: palette,
        ticks: 220,
        scalar: 1.05,
        disableForReducedMotion: true,
      });
      // Streamer burst follow-up
      window.setTimeout(() => {
        confetti({
          particleCount: 32,
          angle: 72,
          spread: 50,
          startVelocity: 46,
          origin: { x: 0.14, y: 0.9 },
          colors: palette,
          shapes: ['square'],
          scalar: 1.25,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 32,
          angle: 108,
          spread: 50,
          startVelocity: 46,
          origin: { x: 0.86, y: 0.9 },
          colors: palette,
          shapes: ['square'],
          scalar: 1.25,
          disableForReducedMotion: true,
        });
      }, 120);
    }

    window.setTimeout(() => {
      setIsBooming(false);
    }, 980);

    window.setTimeout(() => {
      boomLockRef.current = false;
    }, 1150);
  }, [reducedMotion]);

  // Drain energy gently when idle
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isDancingRef.current && !boomLockRef.current) {
        setEnergy((prev) => {
          if (prev <= 0) return 0;
          return Math.max(0, prev - dt * 13);
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Auto-advance hero slider (paused while dancing, hovering hero, or playing audio)
  useEffect(() => {
    if (isDancing || isHoveringHero || isPlayingAudio || reducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % STORE_CONFIG.heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isDancing, isHoveringHero, isPlayingAudio, reducedMotion]);

  // Manage audio playback and BEAT_TIMES triggers
  useEffect(() => {
    if (!isPlayingAudio) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      lastBeatCheckRef.current = -1;
      return;
    }

    if (hasAudioTrack) {
      if (!audioRef.current) {
        const audio = new Audio(STORE_CONFIG.heroAssets.audioTrack);
        audio.loop = true;
        audioRef.current = audio;
      }
      audioRef.current.volume = volume;
      audioRef.current.play().catch(() => {
        // Autoplay or missing audio fails silently
      });
    }

    const startTime = performance.now();
    const interval = window.setInterval(() => {
      const elapsedSec = audioRef.current && hasAudioTrack
        ? audioRef.current.currentTime
        : ((performance.now() - startTime) / 1000) % 28;

      for (const beatTime of STORE_CONFIG.beatTimes) {
        if (
          Math.abs(elapsedSec - beatTime) < 0.14 &&
          Math.abs(lastBeatCheckRef.current - beatTime) > 0.3
        ) {
          lastBeatCheckRef.current = beatTime;
          setIsDancing(true);
          if (stopTimeoutRef.current) window.clearTimeout(stopTimeoutRef.current);
          stopTimeoutRef.current = window.setTimeout(() => setIsDancing(false), 950);
          triggerBoom();
        }
      }
    }, 80);

    return () => {
      window.clearInterval(interval);
    };
  }, [isPlayingAudio, hasAudioTrack, volume, triggerBoom]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (stopTimeoutRef.current) window.clearTimeout(stopTimeoutRef.current);
    };
  }, []);

  const handlePointerInteraction = useCallback(
    (clientX: number, clientY: number) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;

      const relX = clientX - rect.left;
      const relY = clientY - rect.top;

      cursorX.set(relX);
      cursorY.set(relY);

      const nx = ((relX / rect.width) - 0.5) * 2;
      const ny = ((relY / rect.height) - 0.5) * 2;
      normX.set(nx);
      normY.set(ny);

      if (currentSlide !== 0) return;

      if (!hasInteracted) setHasInteracted(true);
      setIsDancing(true);

      if (stopTimeoutRef.current) {
        window.clearTimeout(stopTimeoutRef.current);
      }
      stopTimeoutRef.current = window.setTimeout(() => {
        setIsDancing(false);
      }, 600);

      // Measure movement distance to charge ENERGY meter & spawn sparkles
      const prev = lastCursorRef.current;
      const dist = prev ? Math.hypot(relX - prev.x, relY - prev.y) : 10;
      lastCursorRef.current = { x: relX, y: relY };

      if (dist > 3 && !boomLockRef.current) {
        const gain = Math.min(5.2, dist * 0.14);
        setEnergy((prevEnergy) => {
          const next = Math.min(100, prevEnergy + gain);
          if (next >= 100) {
            window.setTimeout(() => triggerBoom(), 0);
          }
          return next;
        });
      }

      // Spawn delicate sparkle / heart particles along cursor trail
      const now = performance.now();
      if (!reducedMotion && dist > 6 && now - lastParticleTimeRef.current > 45) {
        lastParticleTimeRef.current = now;
        const kinds: SparkleParticle['kind'][] = ['heart', 'sparkle', 'dot'];
        const id = now + Math.random();
        const newParticle: SparkleParticle = {
          id,
          x: relX,
          y: relY,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          size: 8 + Math.random() * 7,
          dx: (Math.random() - 0.5) * 32,
          dy: -16 - Math.random() * 26,
        };
        setParticles((prevList) => [...prevList.slice(-16), newParticle]);
        window.setTimeout(() => {
          setParticles((prevList) => prevList.filter((p) => p.id !== id));
        }, 720);
      }
    },
    [currentSlide, cursorX, cursorY, hasInteracted, normX, normY, reducedMotion, triggerBoom]
  );

  const handleMouseLeave = () => {
    setIsHoveringHero(false);
    cursorX.set(-100);
    cursorY.set(-100);
    normX.set(0);
    normY.set(0);
    lastCursorRef.current = null;
  };

  const toggleAudio = () => {
    const next = !isPlayingAudio;
    setIsPlayingAudio(next);
    if (next && !hasAudioTrack) {
      setShowAudioNote(true);
      window.setTimeout(() => setShowAudioNote(false), 3600);
    }
  };

  const slide = STORE_CONFIG.heroSlides[currentSlide];
  const energyLabel = getEnergyStatusLabel(energy, isBooming);

  return (
    <section
      ref={heroRef}
      onMouseEnter={() => setIsHoveringHero(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={(e) => handlePointerInteraction(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          handlePointerInteraction(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      className={`relative w-full overflow-hidden bg-[#EADBCB] ${
        currentSlide === 0 && isHoveringHero ? 'md:cursor-none' : ''
      } ${isBooming && !reducedMotion ? 'animate-boom-shake' : ''}`}
    >
      {/* Dynamic Slide Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.accentGradient} transition-colors duration-700`}
      />

      {/* Warm Studio Architectural Light & Sunlit Botanical Leaf Shadow (left edge, matching screenshot) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Diagonal studio window light beam */}
        <div
          className="absolute -top-24 left-[28%] w-[520px] h-[680px] rotate-12 opacity-60"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,252,248,0.72) 0%, rgba(255,250,244,0.22) 55%, rgba(234,219,203,0) 100%)',
          }}
        />
        {/* Sunlit palm & botanical shadow silhouette on left */}
        <svg
          viewBox="0 0 320 560"
          className="absolute left-0 top-0 h-full w-auto opacity-30 mix-blend-multiply"
          fill="none"
          aria-hidden="true"
        >
          <g fill="#5C4D3F">
            <path d="M-20 -10C45 18 98 62 140 120C88 86 42 54 -20 26Z" />
            <path d="M-25 46C42 74 96 118 134 172C82 142 36 108 -25 84Z" />
            <path d="M-30 112C35 138 82 178 112 228C66 200 22 172 -30 148Z" />
            <path d="M-20 340C30 348 76 378 104 422C58 408 16 392 -20 374Z" />
            <path d="M-15 398C44 416 86 448 118 492C68 476 22 454 -15 430Z" />
            <path d="M34 550C44 470 52 385 44 300C60 368 62 464 52 550Z" />
          </g>
        </svg>
      </div>

      {/* Soft white-pink flash overlay on BOOM */}
      <AnimatePresence>
        {isBooming && !reducedMotion && (
          <motion.div
            initial={{ opacity: 0.72 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-40"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.88) 0%, rgba(243,227,224,0.65) 50%, transparent 100%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Kinetic "BOOM" Typography Overlay */}
      <AnimatePresence>
        {isBooming && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="flex items-baseline gap-1 sm:gap-2">
              {['B', 'O', 'O', 'M'].map((letter, idx) => (
                <motion.span
                  key={letter + idx}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.4, filter: 'blur(14px)', y: 24 }
                  }
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: [0, 1, 1, 0],
                          scale: [0.45, 1.18, 1.04, 1.28],
                          filter: ['blur(14px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
                          y: [24, 0, -4, -18],
                        }
                  }
                  transition={{
                    duration: 0.92,
                    delay: idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-serif-display text-6xl sm:text-8xl lg:text-9xl font-bold tracking-wider text-[#A85D66] drop-shadow-[0_10px_28px_rgba(255,255,255,0.85)]"
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0.2, rotate: -25 }}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1.25, 1.4], rotate: 8 }}
                transition={{ duration: 0.85, delay: 0.18 }}
                className="font-script-accent text-5xl sm:text-7xl text-[#2B2326]"
              >
                ♡
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Rose Cursor + Blush Trail + Sparkle/Heart Particles (desktop hero slide 1) */}
      {currentSlide === 0 && !reducedMotion && (
        <div className="pointer-events-none absolute inset-0 z-30 hidden md:block overflow-hidden">
          {isHoveringHero && (
            <>
              {/* Soft blush halo trail */}
              <motion.div
                style={{ x: trailX, y: trailY }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F3E3E0]/65 border border-[#A85D66]/35 backdrop-blur-[1px]"
              />
              {/* Crisp rose center dot */}
              <motion.div
                style={{ x: cursorX, y: cursorY }}
                animate={{ scale: isDancing ? 1.25 : 1 }}
                transition={{ duration: 0.15 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#A85D66] shadow-[0_0_12px_rgba(168,93,102,0.6)]"
              />
            </>
          )}

          {/* Sparkle & Heart Trail Particles */}
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0.95, x: p.x, y: p.y, scale: 0.5 }}
              animate={{
                opacity: 0,
                x: p.x + p.dx,
                y: p.y + p.dy,
                scale: 1.15,
              }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              style={{ fontSize: `${p.size}px` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-[#A85D66] font-semibold"
            >
              {p.kind === 'heart' ? '♡' : p.kind === 'sparkle' ? '✦' : '•'}
            </motion.span>
          ))}
        </div>
      )}

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-14 lg:py-0 min-h-[540px] lg:min-h-[580px] flex flex-col lg:grid lg:grid-cols-12 items-center gap-6">
        {/* Left Content Column */}
        <div className="w-full lg:col-span-6 lg:pl-6 py-4 lg:py-16 text-center lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#A85D66] mb-3.5">
                {slide.eyebrow}
              </p>
              <h1 className="font-serif-display text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.08] tracking-tight text-[#2B2326] text-balance">
                {slide.headlineTop}
                <br />
                <span>{slide.headlineBottomPrefix}</span>
                <span className="font-script-accent text-[1.18em] font-normal text-[#2B2326] inline-block ml-1">
                  {slide.headlineScriptWord}
                </span>
              </h1>
              <p className="mt-4 sm:mt-5 text-sm sm:text-[15px] leading-relaxed text-[#5D4F52] max-w-md mx-auto lg:mx-0">
                {slide.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <MagneticButton
                  onClick={() => navigate(slide.ctaLink)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium shadow-[0_8px_22px_rgba(168,93,102,0.28)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D66]"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive Dance ENERGY Meter + BOOM Control (shown on Slide 1) */}
          {currentSlide === 0 && (
            <div className="mt-7 max-w-md mx-auto lg:mx-0">
              <div className="bg-[#FDFBFA]/82 backdrop-blur-md border border-[#E6D7CE] rounded-2xl px-4 py-3 shadow-[0_6px_20px_rgba(43,35,38,0.06)]">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <motion.span
                      animate={
                        isDancing && !reducedMotion
                          ? { scale: [1, 1.25, 1] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.45, repeat: isDancing ? Infinity : 0 }}
                      className="inline-flex items-center justify-center text-[#A85D66]"
                    >
                      <Heart className="w-4 h-4 fill-[#A85D66]" />
                    </motion.span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5E4D51]">
                      Energy
                    </span>
                    <span className="text-xs font-medium text-[#A85D66] tabular-nums">
                      · {energyLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {boomCount > 0 && (
                      <span className="text-[11px] font-medium text-[#6E5F63] tabular-nums">
                        Booms: <strong className="text-[#A85D66]">{boomCount}</strong>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={triggerBoom}
                      className="px-3 py-1 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-[11px] font-semibold tracking-wide transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A85D66]"
                    >
                      BOOM
                    </button>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="h-2 w-full rounded-full bg-[#EDE0DA] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D7999F] via-[#A85D66] to-[#8F424C] transition-all duration-100"
                    style={{ width: `${Math.max(4, energy)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Model / Showcase Stage */}
        <div className="relative w-full lg:col-span-6 h-[390px] sm:h-[460px] lg:h-[580px] flex items-end justify-center">
          {/* Handwritten Note on top-right matching screenshot */}
          <div className="pointer-events-none absolute top-4 right-2 sm:top-12 sm:right-4 lg:right-0 z-20 text-center -rotate-6">
            <p className="font-script-accent text-[26px] sm:text-[32px] leading-[1.08] text-white/90 drop-shadow-[0_2px_8px_rgba(92,70,56,0.22)]">
              {slide.noteLine1}
              <br />
              {slide.noteLine2}
              {slide.noteLine3 && (
                <>
                  <br />
                  <span className="text-[22px]">{slide.noteLine3}</span>
                </>
              )}
            </p>
          </div>

          {currentSlide === 0 ? (
            <>
              {/* Soft warm pulsing glow behind dancing model */}
              <motion.div
                animate={
                  reducedMotion
                    ? {}
                    : {
                        scale: isDancing ? [1, 1.14, 1.04] : 1,
                        opacity: isDancing ? 0.85 : 0.45,
                      }
                }
                transition={{
                  duration: 0.75,
                  repeat: isDancing ? Infinity : 0,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute bottom-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,250,242,0.95) 0%, rgba(243,227,224,0.65) 52%, transparent 75%)',
                }}
              />

              {/* Interactive hint that fades out after first move */}
              <AnimatePresence>
                {!hasInteracted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDFBFA]/88 border border-[#E5D6CC] shadow-sm text-xs text-[#5E4D51] whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#A85D66]" />
                    <span>
                      {isTouchDevice
                        ? 'Touch and drag to make her dance'
                        : 'Move your mouse to make her dance'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Parallax + Tilt Stage */}
              <motion.div
                style={
                  reducedMotion
                    ? undefined
                    : {
                        x: parallaxX,
                        y: parallaxY,
                        rotateY: tiltY,
                        rotateX: tiltX,
                        transformPerspective: 900,
                      }
                }
                className="relative w-full h-full flex items-end justify-center"
              >
                {hasIdleImg || hasDanceVid ? (
                  <div className="relative h-full w-full flex items-end justify-center">
                    {hasIdleImg && (
                      <img
                        src={STORE_CONFIG.heroAssets.idleImage}
                        alt={`${STORE_CONFIG.brandName} Fashion Model`}
                        className={`h-[94%] w-auto object-contain object-bottom transition-opacity duration-500 ${
                          isDancing && hasDanceVid ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                    )}
                    {hasDanceVid && (
                      <video
                        ref={videoRef}
                        src={STORE_CONFIG.heroAssets.danceVideo}
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className={`absolute bottom-0 h-[94%] w-auto object-contain object-bottom transition-opacity duration-500 ${
                          isDancing ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      />
                    )}
                  </div>
                ) : (
                  <HeroModelPlaceholder
                    isDancing={isDancing}
                    energy={energy}
                    reducedMotion={reducedMotion}
                  />
                )}
              </motion.div>
            </>
          ) : (
            /* Showcase artwork for Slides 2 & 3 */
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="relative w-[270px] sm:w-[320px] h-[340px] sm:h-[420px] mb-8 rounded-3xl overflow-hidden shadow-[0_24px_48px_rgba(72,49,40,0.16)] border border-white/50"
              >
                <FashionArtwork
                  garmentType={slide.showcaseGarment || 'ribbed-knit-sweater'}
                  colorHex={slide.id === 'slide-2' ? '#F3EEE8' : '#231F22'}
                  accentHex="#A85D66"
                />
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Music Toggle + Volume Slider (bottom right, above controls) */}
      <div className="absolute top-4 right-4 sm:top-auto sm:bottom-5 sm:right-16 z-20 flex flex-col items-end gap-1.5">
        <AnimatePresence>
          {showAudioNote && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-3 py-1.5 rounded-xl bg-[#2B2326] text-white text-[11px] shadow-md max-w-[230px]"
            >
              Beat-sync demo active. Drop <code className="text-[#F3E3E0]">boom-clap.mp3</code> in{' '}
              <code className="text-[#F3E3E0]">public/audio/</code> for custom audio.
            </motion.div>
          )}
        </AnimatePresence>

        <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#FDFBFA]/85 backdrop-blur-md border border-[#E5D6CC] shadow-sm">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlayingAudio ? 'Pause music' : 'Play music'}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#2B2326] hover:text-[#A85D66] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A85D66]"
          >
            {isPlayingAudio ? (
              <span className="inline-flex items-end gap-[2px] h-3.5 w-4" aria-hidden="true">
                <span className="w-[3px] h-full bg-[#A85D66] rounded-full origin-bottom animate-eq-1" />
                <span className="w-[3px] h-full bg-[#A85D66] rounded-full origin-bottom animate-eq-2" />
                <span className="w-[3px] h-full bg-[#A85D66] rounded-full origin-bottom animate-eq-3" />
                <span className="w-[3px] h-full bg-[#A85D66] rounded-full origin-bottom animate-eq-4" />
              </span>
            ) : (
              <Music className="w-3.5 h-3.5 text-[#A85D66]" />
            )}
            <span className="whitespace-nowrap">{isPlayingAudio ? 'Beat On' : 'Music'}</span>
          </button>

          {isPlayingAudio && (
            <div className="flex items-center gap-1.5 pl-1 border-l border-[#E5D6CC]">
              {volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-[#6E5F63]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#6E5F63]" />
              )}
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Music volume"
                className="w-14 sm:w-16 accent-[#A85D66] cursor-pointer h-1"
              />
            </div>
          )}
        </div>
      </div>

      {/* Slider Left/Right Arrows */}
      <button
        type="button"
        onClick={() =>
          setCurrentSlide(
            (prev) => (prev - 1 + STORE_CONFIG.heroSlides.length) % STORE_CONFIG.heroSlides.length
          )
        }
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/75 hover:bg-white text-[#6E5F63] hover:text-[#2B2326] flex items-center justify-center shadow-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A85D66]"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() =>
          setCurrentSlide((prev) => (prev + 1) % STORE_CONFIG.heroSlides.length)
        }
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/75 hover:bg-white text-[#6E5F63] hover:text-[#2B2326] flex items-center justify-center shadow-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A85D66]"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Slider Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {STORE_CONFIG.heroSlides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentSlide === idx
                ? 'w-5 bg-white shadow-sm'
                : 'w-2 bg-white/55 hover:bg-white/85'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
