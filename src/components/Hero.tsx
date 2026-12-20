import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Armchair,
  Car,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Gem,
  Mountain,
  Zap,
} from 'lucide-react';
import { CATEGORY_STRIP_ITEMS } from '../data/fleet';

gsap.registerPlugin(ScrollTrigger);

interface HeroCarItem {
  id: string;
  name: string;
  category: string;
  rateLabel: string;
  orbitFolder: string;
  alt: string;
}

const HERO_CARS: HeroCarItem[] = [
  {
    id: 'g-class',
    name: 'Mercedes-Benz G-Class',
    category: 'Luxury SUV',
    rateLabel: 'Flagship',
    orbitFolder: 'gclass_360',
    alt: 'All-black Mercedes-Benz G-Class SUV',
  },
  {
    id: 'range-rover-evoque',
    name: 'Range Rover Evoque',
    category: 'SUV & 4×4',
    rateLabel: '1,150 MAD/d',
    orbitFolder: 'evoque_360',
    alt: 'All-black Range Rover Evoque SUV',
  },
  {
    id: 'mercedes-c220d',
    name: 'Mercedes-Benz C220d',
    category: 'Executive sedan',
    rateLabel: '950 MAD/d',
    orbitFolder: 'c220d_360',
    alt: 'All-black Mercedes-Benz C220d AMG Line sedan',
  },
  {
    id: 'audi-q8',
    name: 'Audi Q8',
    category: 'Luxury coupe SUV',
    rateLabel: 'Black Optics',
    orbitFolder: 'audi_q8_360',
    alt: 'All-black Audi Q8 S-line coupe SUV',
  },
  {
    id: 'vw-touareg',
    name: 'Volkswagen Touareg',
    category: 'SUV & 4×4',
    rateLabel: 'R-Line Black',
    orbitFolder: 'touareg_360',
    alt: 'All-black Volkswagen Touareg R-Line SUV',
  },
];

interface OrbitAngle {
  file: string;
  label: string;
  deg: number;
  shadowScaleX: number;
}

const ORBIT_ANGLES: OrbitAngle[] = [
  { file: '0_front.webp', label: 'Front', deg: 0, shadowScaleX: 0.56 },
  { file: '1_front_left.webp', label: 'Front-left', deg: 45, shadowScaleX: 0.88 },
  { file: '2_left.webp', label: 'Left side', deg: 90, shadowScaleX: 0.96 },
  { file: '3_rear_left.webp', label: 'Rear-left', deg: 135, shadowScaleX: 0.86 },
  { file: '4_rear.webp', label: 'Rear', deg: 180, shadowScaleX: 0.54 },
  { file: '5_rear_right.webp', label: 'Rear-right', deg: 225, shadowScaleX: 0.86 },
  { file: '6_right.webp', label: 'Right side', deg: 270, shadowScaleX: 0.96 },
  { file: '7_front_right.webp', label: 'Front-right', deg: 315, shadowScaleX: 0.88 },
];

const INITIAL_ORBIT_INDEX = 1; // Front-left 3/4 hero angle
const ORBIT_PX_PER_STEP = 56;
const AUTO_ADVANCE_SECONDS = 3.6;

function CategoryIcon({ icon }: { icon: (typeof CATEGORY_STRIP_ITEMS)[number]['icon'] }) {
  const iconClass = 'w-5 h-5 stroke-[1.6]';
  switch (icon) {
    case 'all':
      return <CarFront className={iconClass} aria-hidden="true" />;
    case 'suv':
      return <Mountain className={iconClass} aria-hidden="true" />;
    case 'electric':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'executive':
      return <Armchair className={iconClass} aria-hidden="true" />;
    case 'compact':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'luxury':
      return <Gem className={iconClass} aria-hidden="true" />;
  }
}

function CategorySubtitle(icon: (typeof CATEGORY_STRIP_ITEMS)[number]['icon']) {
  switch (icon) {
    case 'all':
      return 'Full lineup';
    case 'suv':
      return 'Atlas & coast';
    case 'electric':
      return 'Eco drive';
    case 'executive':
      return 'Business class';
    case 'compact':
      return 'City agile';
    case 'luxury':
      return 'Flagship trim';
  }
}

interface HeroProps {
  onBookDatesClick: () => void;
}

export function Hero({ onBookDatesClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const carSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitFrameRefs = useRef<(HTMLImageElement | null)[][]>(HERO_CARS.map(() => []));
  const progressFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const orbitFloatsRef = useRef<number[]>(HERO_CARS.map(() => INITIAL_ORBIT_INDEX));
  const orbitDisplayIdxsRef = useRef<number[]>(HERO_CARS.map(() => INITIAL_ORBIT_INDEX));
  const orbitStateRef = useRef({ value: INITIAL_ORBIT_INDEX });
  const isOrbitDraggingRef = useRef(false);
  const orbitDragCarIdxRef = useRef(0);
  const orbitDragLastXRef = useRef(0);
  const orbitDragLastTimeRef = useRef(0);
  const orbitVelocityRef = useRef(0);
  const tiltQuickRef = useRef<{
    rotY: gsap.QuickToFunc;
    rotX: gsap.QuickToFunc;
    shiftX: gsap.QuickToFunc;
    shadowX: gsap.QuickToFunc;
  } | null>(null);
  const activeIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const isPausedRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isOrbitDragging, setIsOrbitDragging] = useState(false);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const applyOrbitVisual = useCallback((carIdx: number, rawFloat: number, leanVelocity = 0) => {
    const count = ORBIT_ANGLES.length;
    // Keep unwrapped continuous angle so GSAP never jumps across the 0/8 seam
    orbitFloatsRef.current[carIdx] = rawFloat;
    const idx = ((Math.round(rawFloat) % count) + count) % count;

    if (idx !== orbitDisplayIdxsRef.current[carIdx]) {
      const carFrames = orbitFrameRefs.current[carIdx];
      const prevEl = carFrames?.[orbitDisplayIdxsRef.current[carIdx]];
      const nextEl = carFrames?.[idx];
      if (prevEl) prevEl.style.opacity = '0';
      if (nextEl) nextEl.style.opacity = '1';
      orbitDisplayIdxsRef.current[carIdx] = idx;

      if (carIdx === activeIndexRef.current && floorShadowRef.current && !prefersReducedMotion()) {
        gsap.to(floorShadowRef.current, {
          scaleX: ORBIT_ANGLES[idx].shadowScaleX,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    }

    if (tiltQuickRef.current && !prefersReducedMotion()) {
      const clampedLean = Math.max(-6, Math.min(6, leanVelocity * -0.8));
      tiltQuickRef.current.rotY(clampedLean);
    }
  }, []);

  const goToCar = useCallback((nextIndex: number, direction: 1 | -1 = 1) => {
    const total = HERO_CARS.length;
    const target = ((nextIndex % total) + total) % total;
    const current = activeIndexRef.current;

    if (target === current || isTransitioningRef.current) return;

    const currentEl = carSlideRefs.current[current];
    const nextEl = carSlideRefs.current[target];
    if (!currentEl || !nextEl) return;

    isTransitioningRef.current = true;
    progressTweenRef.current?.kill();
    orbitTweenRef.current?.kill();
    setIsOrbitDragging(false);
    isOrbitDraggingRef.current = false;

    // Cars face left: advancing (direction === 1) swings current car into 3D depth on the left
    // and rotates the next car forward from 3D depth on the right.
    const exitX = direction === 1 ? -90 : 90;
    const enterX = direction === 1 ? 90 : -90;
    const exitRotY = direction === 1 ? -38 : 38;
    const enterRotY = direction === 1 ? 38 : -38;

    if (prefersReducedMotion()) {
      gsap.set(currentEl, {
        autoAlpha: 0,
        xPercent: 0,
        z: 0,
        rotationY: 0,
        rotationX: 0,
        scale: 1,
      });
      gsap.set(nextEl, {
        autoAlpha: 1,
        xPercent: 0,
        z: 0,
        rotationY: 0,
        rotationX: 0,
        scale: 1,
      });
      activeIndexRef.current = target;
      setActiveIndex(target);
      isTransitioningRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        activeIndexRef.current = target;
        isTransitioningRef.current = false;
      },
    });

    gsap.set(nextEl, {
      transformPerspective: 1150,
      transformOrigin: '50% 62%',
      xPercent: enterX,
      z: -260,
      rotationY: enterRotY,
      rotationX: 4,
      autoAlpha: 0,
      scale: 0.78,
      zIndex: 2,
    });
    gsap.set(currentEl, {
      transformPerspective: 1150,
      transformOrigin: '50% 62%',
      zIndex: 1,
    });

    // Subtle caption swap
    if (captionRef.current) {
      tl.to(
        captionRef.current,
        {
          y: -5,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
          onComplete: () => {
            setActiveIndex(target);
          },
        },
        0
      ).fromTo(
        captionRef.current,
        { y: 6, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out' },
        0.28
      );
    } else {
      setActiveIndex(target);
    }

    // Dynamic 3D floor shadow tracks the vehicle swing
    if (floorShadowRef.current) {
      tl.to(
        floorShadowRef.current,
        {
          xPercent: direction === 1 ? -14 : 14,
          scaleX: 0.76,
          opacity: 0.32,
          duration: 0.42,
          ease: 'power2.in',
        },
        0
      ).to(
        floorShadowRef.current,
        {
          xPercent: 0,
          scaleX: ORBIT_ANGLES[orbitDisplayIdxsRef.current[target]].shadowScaleX,
          opacity: 0.85,
          duration: 0.62,
          ease: 'power3.out',
        },
        0.34
      );
    }

    // Rotate current car smoothly into 3D depth
    tl.to(
      currentEl,
      {
        xPercent: exitX,
        z: -260,
        rotationY: exitRotY,
        rotationX: 4,
        autoAlpha: 0,
        scale: 0.78,
        duration: 0.62,
        ease: 'power3.in',
      },
      0
    );

    // Swing next car forward out of 3D depth with smooth brake-settle easing
    tl.to(
      nextEl,
      {
        xPercent: 0,
        z: 0,
        rotationY: 0,
        rotationX: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.84,
        ease: 'power3.out',
      },
      0.14
    );
  }, []);

  const handleNext = useCallback(() => {
    goToCar(activeIndexRef.current + 1, 1);
  }, [goToCar]);

  const handlePrev = useCallback(() => {
    goToCar(activeIndexRef.current - 1, -1);
  }, [goToCar]);

  const handleSelectCar = useCallback(
    (index: number) => {
      if (index === activeIndexRef.current) return;
      const dir: 1 | -1 = index > activeIndexRef.current ? 1 : -1;
      goToCar(index, dir);
    },
    [goToCar]
  );

  // Initial 3D mount animation, interactive quickTo tilt, and scroll-linked 3D depth drift
  useEffect(() => {
    const ctx = gsap.context(() => {
      HERO_CARS.forEach((_, idx) => {
        const el = carSlideRefs.current[idx];
        if (!el) return;
        if (idx === 0) {
          gsap.set(el, {
            transformPerspective: 1150,
            transformOrigin: '50% 62%',
            autoAlpha: 1,
            xPercent: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            zIndex: 2,
          });
          if (!prefersReducedMotion()) {
            gsap.fromTo(
              el,
              {
                xPercent: 26,
                z: -160,
                rotationY: 20,
                rotationX: 3,
                autoAlpha: 0,
                scale: 0.9,
              },
              {
                xPercent: 0,
                z: 0,
                rotationY: 0,
                rotationX: 0,
                autoAlpha: 1,
                scale: 1,
                duration: 1.05,
                ease: 'power3.out',
              }
            );
          }
        } else {
          gsap.set(el, {
            transformPerspective: 1150,
            transformOrigin: '50% 62%',
            autoAlpha: 0,
            xPercent: 90,
            z: -260,
            rotationY: 38,
            rotationX: 4,
            scale: 0.78,
            zIndex: 1,
          });
        }
      });

      if (!prefersReducedMotion() && stageTiltRef.current && floorShadowRef.current) {
        gsap.set(stageTiltRef.current, {
          transformPerspective: 1200,
          transformOrigin: '50% 58%',
        });
        tiltQuickRef.current = {
          rotY: gsap.quickTo(stageTiltRef.current, 'rotationY', {
            duration: 0.55,
            ease: 'power3.out',
          }),
          rotX: gsap.quickTo(stageTiltRef.current, 'rotationX', {
            duration: 0.55,
            ease: 'power3.out',
          }),
          shiftX: gsap.quickTo(stageTiltRef.current, 'x', {
            duration: 0.55,
            ease: 'power3.out',
          }),
          shadowX: gsap.quickTo(floorShadowRef.current, 'x', {
            duration: 0.65,
            ease: 'power3.out',
          }),
        };
      }

      if (!prefersReducedMotion() && sectionRef.current && stageParallaxRef.current) {
        gsap.set(stageParallaxRef.current, { transformPerspective: 1200 });
        gsap.to(stageParallaxRef.current, {
          xPercent: -6,
          z: -90,
          rotationY: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => {
      orbitTweenRef.current?.kill();
      tiltQuickRef.current = null;
      ctx.revert();
    };
  }, []);

  // Auto-advance timeline synced with the active hairline progress segment
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    progressTweenRef.current?.kill();

    progressFillRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      gsap.set(bar, { scaleX: idx < activeIndex ? 1 : 0, transformOrigin: 'left center' });
    });

    const activeBar = progressFillRefs.current[activeIndex];
    if (!activeBar || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      activeBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTO_ADVANCE_SECONDS,
        ease: 'none',
        paused: isPausedRef.current,
        onComplete: () => {
          goToCar(activeIndexRef.current + 1, 1);
        },
      }
    );

    progressTweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, [activeIndex, goToCar]);

  // Pause/resume active progress bar cleanly on hover, focus, or drag
  useEffect(() => {
    const tween = progressTweenRef.current;
    if (!tween) return;
    if (isPaused || isOrbitDragging) {
      tween.pause();
    } else {
      tween.resume();
    }
  }, [isPaused, isOrbitDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    orbitTweenRef.current?.kill();
    isOrbitDraggingRef.current = true;
    orbitDragCarIdxRef.current = activeIndexRef.current;
    setIsOrbitDragging(true);
    orbitDragLastXRef.current = e.clientX;
    orbitDragLastTimeRef.current = performance.now();
    orbitVelocityRef.current = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isOrbitDraggingRef.current) return;
    const carIdx = orbitDragCarIdxRef.current;
    const now = performance.now();
    const dx = e.clientX - orbitDragLastXRef.current;
    const dt = Math.max(8, now - orbitDragLastTimeRef.current);
    orbitDragLastXRef.current = e.clientX;
    orbitDragLastTimeRef.current = now;

    // Pulling right spins front nose right (clockwise); pulling left spins counter-clockwise
    const stepDelta = -dx / ORBIT_PX_PER_STEP;
    const instVel = stepDelta / (dt / 1000);
    orbitVelocityRef.current = orbitVelocityRef.current * 0.55 + instVel * 0.45;
    applyOrbitVisual(carIdx, orbitFloatsRef.current[carIdx] + stepDelta, orbitVelocityRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isOrbitDraggingRef.current) return;
    const carIdx = orbitDragCarIdxRef.current;
    isOrbitDraggingRef.current = false;
    setIsOrbitDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const startVal = orbitFloatsRef.current[carIdx];
    const momentumSteps = Math.max(-5, Math.min(5, orbitVelocityRef.current * 0.22));
    const targetVal = Math.round(startVal + momentumSteps);
    orbitStateRef.current.value = startVal;
    orbitTweenRef.current?.kill();

    if (prefersReducedMotion()) {
      applyOrbitVisual(carIdx, targetVal, 0);
    } else {
      orbitTweenRef.current = gsap.to(orbitStateRef.current, {
        value: targetVal,
        duration: 0.65,
        ease: 'power3.out',
        onUpdate: () => {
          applyOrbitVisual(carIdx, orbitStateRef.current.value, 0);
        },
        onComplete: () => {
          tiltQuickRef.current?.rotY(0);
        },
      });
    }
    orbitVelocityRef.current = 0;
  };

  const handleScrollStrip = () => {
    const el = stripRef.current;
    if (el && el.scrollWidth > el.clientWidth + 4) {
      el.scrollBy({ left: 200, behavior: 'smooth' });
      return;
    }
    const fleetSection = document.getElementById('fleet');
    fleetSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentCar = HERO_CARS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="bg-white pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-left">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B6B68]">
              Morocco Airport Fleet
            </p>
            <h1 className="text-[29px] min-[375px]:text-[32px] min-[410px]:text-[34px] sm:text-[48px] xl:text-[54px] font-extrabold leading-[1.1] sm:leading-[1.06] tracking-[-0.035em] text-[#141414] [text-wrap:balance]">
              Premium Car Rental{' '}
              <span className="whitespace-nowrap">
                <span className="font-bold text-[#6B6B68]">in</span>{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#141414]">Fes Saiss</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-[0.07em] h-[0.16em] bg-[#E6E2D8] rounded-full -z-0"
                  />
                </span>
              </span>
            </h1>
            <p className="italic text-[15px] sm:text-[16px] leading-[1.6] text-[#52524E] max-w-[470px] mx-auto lg:mx-0">
              All-in MAD daily rates with unlimited kilometers, terminal-side digital pickup, and
              Jawaz toll access across Casablanca, Marrakech, and Fes.
            </p>
            <div className="pt-1 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onBookDatesClick}
                className="inline-flex items-center justify-center bg-[#141414] text-white text-[14px] font-semibold px-6 py-3 rounded-[10px] hover:bg-[#2A2A28] active:scale-[0.98] transition-all duration-150 shadow-[0_4px_14px_rgba(20,20,20,0.12)] whitespace-nowrap cursor-pointer min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
              >
                Start Your Journey
              </button>
            </div>
          </div>

          {/* GSAP 3D Animated Multi-Car Stage */}
          <div
            className="lg:col-span-7 flex flex-col items-center lg:items-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="w-full max-w-[720px] [perspective:1400px]">
              <div
                ref={stageParallaxRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={(e) => {
                  isOrbitDraggingRef.current = false;
                  setIsOrbitDragging(false);
                  if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
                aria-roledescription="carousel"
                aria-label={`${currentCar.name} 360-degree interactive turntable. Press and drag horizontally to inspect all sides.`}
                className={`relative w-full h-[210px] min-[420px]:h-[250px] sm:h-[310px] lg:h-[336px] xl:h-[360px] overflow-hidden select-none touch-pan-y will-change-transform ${
                  isOrbitDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab active:cursor-grabbing'
                }`}
              >
                {/* Soft left/right studio fade masks so cars emerge smoothly from pure white */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-white to-transparent z-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-white to-transparent z-20"
                />

                {/* Grounded 3D elliptical ambient floor shadow */}
                <div
                  ref={floorShadowRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[74%] h-4 rounded-full bg-black/[0.06] blur-md will-change-transform"
                />

                <div
                  ref={stageTiltRef}
                  className="relative w-full h-full will-change-transform"
                >
                  {HERO_CARS.map((car, index) => (
                    <div
                      key={car.id}
                      ref={(el) => {
                        carSlideRefs.current[index] = el;
                      }}
                      aria-hidden={index !== activeIndex}
                      className="absolute inset-0 flex items-end justify-center pb-2 will-change-transform mix-blend-multiply [backface-visibility:hidden]"
                    >
                      <div className="relative w-full h-full">
                        {ORBIT_ANGLES.map((angle, frameIdx) => (
                          <img
                            key={angle.file}
                            ref={(el) => {
                              if (!orbitFrameRefs.current[index]) {
                                orbitFrameRefs.current[index] = [];
                              }
                              orbitFrameRefs.current[index][frameIdx] = el;
                            }}
                            src={`/assets/hero_cars/${car.orbitFolder}/${angle.file}`}
                            alt={`${car.alt} — ${angle.label} view`}
                            draggable={false}
                            fetchPriority={
                              index === 0 && frameIdx === INITIAL_ORBIT_INDEX ? 'high' : 'auto'
                            }
                            loading="eager"
                            referrerPolicy="no-referrer"
                            style={{ opacity: frameIdx === INITIAL_ORBIT_INDEX ? 1 : 0 }}
                            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none select-none transition-none"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean unboxed car readout + manual controls */}
              <div className="mt-3 sm:mt-4 px-1 flex items-center justify-between gap-3">
                <div
                  ref={captionRef}
                  aria-live="polite"
                  className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[12.5px] sm:text-[13px]"
                >
                  <span className="font-mono tabular-nums text-[11.5px] text-[#6B6B68]">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(HERO_CARS.length).padStart(2, '0')}
                  </span>
                  <span className="text-[#C8C8C4]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-semibold text-[#141414] truncate">{currentCar.name}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous vehicle"
                    className="w-8 h-8 rounded-full border border-[#E6E6E4] bg-white text-[#141414] flex items-center justify-center hover:border-[#141414] hover:bg-[#FAFAFA] active:scale-95 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next vehicle"
                    className="w-8 h-8 rounded-full border border-[#E6E6E4] bg-white text-[#141414] flex items-center justify-center hover:border-[#141414] hover:bg-[#FAFAFA] active:scale-95 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Segmented hairline progress bar */}
              <div
                className="mt-3 px-1 grid grid-cols-5 gap-2"
                role="tablist"
                aria-label="Select featured vehicle"
              >
                {HERO_CARS.map((car, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={car.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${car.name}`}
                      onClick={() => handleSelectCar(index)}
                      className="group py-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
                    >
                      <span className="block relative h-[2px] w-full bg-[#E8E8E5] rounded-full overflow-hidden group-hover:bg-[#D2D2CE] transition-colors">
                        <span
                          ref={(el) => {
                            progressFillRefs.current[index] = el;
                          }}
                          className="block absolute inset-0 bg-[#141414] rounded-full origin-left will-change-transform"
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Category Icon Strip (Static overview) */}
        <div className="mt-10 sm:mt-12 lg:mt-14 flex items-center gap-3 sm:gap-4">
          <div
            ref={stripRef}
            aria-label="Available fleet categories"
            className="flex-1 grid grid-flow-col auto-cols-[minmax(132px,1fr)] lg:grid-flow-row lg:grid-cols-6 gap-3.5 sm:gap-4 overflow-x-auto pb-1.5 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORY_STRIP_ITEMS.map((item) => (
              <div
                key={item.id}
                className="relative flex flex-col items-center justify-center text-center gap-2.5 rounded-[14px] border border-[#E5E5E2] bg-gradient-to-b from-white via-[#FCFCFB] to-[#F4F4F1] px-3.5 py-4 min-h-[104px] shadow-[0_4px_14px_rgba(20,20,20,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] select-none"
              >
                <span className="w-9 h-9 rounded-[10px] bg-[#141414] text-white flex items-center justify-center shadow-[0_3px_8px_rgba(20,20,20,0.14)]">
                  <CategoryIcon icon={item.icon} />
                </span>
                <div className="space-y-0.5">
                  <span className="block text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap text-[#141414]">
                    {item.label}
                  </span>
                  <span className="block text-[11px] font-medium whitespace-nowrap text-[#6B6B68]">
                    {CategorySubtitle(item.icon)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleScrollStrip}
            aria-label="View full fleet comparison"
            className="w-10 h-10 rounded-full border border-[#E6E6E4] bg-white text-[#141414] flex lg:hidden items-center justify-center shrink-0 hover:border-[#141414] hover:bg-[#FAFAFA] active:scale-95 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
