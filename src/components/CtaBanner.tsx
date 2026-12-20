import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CtaBannerProps {
  onBookDatesClick: () => void;
}

export function CtaBanner({ onBookDatesClick }: CtaBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<SVGCircleElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const ctaBtnRef = useRef<HTMLButtonElement>(null);
  const ctaQuickRef = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const cardEl = cardRef.current;
    if (!sectionEl || !cardEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = revealRefs.current.filter((el): el is HTMLElement => el !== null);

      // Initial subtle entrance when scrolled into view
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: cardEl,
          start: 'top 84%',
          once: true,
        },
      });

      if (mediaWrapRef.current) {
        entranceTl.fromTo(
          mediaWrapRef.current,
          { scale: 1.07, opacity: 0.72 },
          { scale: 1.0, opacity: 1, duration: 1.15, ease: 'power3.out' },
          0
        );
      }

      if (items.length > 0) {
        entranceTl.fromTo(
          items,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.78, stagger: 0.08, ease: 'power3.out' },
          0.08
        );
      }

      if (hairlineRef.current) {
        entranceTl.fromTo(
          hairlineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.out', transformOrigin: 'left center' },
          0.26
        );
      }

      // Scroll-linked parallax drift on the obsidian studio backdrop
      if (mediaWrapRef.current) {
        gsap.fromTo(
          mediaWrapRef.current,
          { yPercent: -5, xPercent: 1.5 },
          {
            yPercent: 5,
            xPercent: -2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }

      // Ultra-subtle ambient orbital ring rotation around the SUV silhouette
      if (orbitRingRef.current) {
        gsap.to(orbitRingRef.current, {
          rotation: 360,
          svgOrigin: '885 260',
          duration: 60,
          ease: 'none',
          repeat: -1,
        });
      }

      // Gentle magnetic micro-pull on primary CTA button
      if (ctaBtnRef.current) {
        ctaQuickRef.current = {
          x: gsap.quickTo(ctaBtnRef.current, 'x', { duration: 0.3, ease: 'power3.out' }),
          y: gsap.quickTo(ctaBtnRef.current, 'y', { duration: 0.3, ease: 'power3.out' }),
        };
      }
    }, sectionRef);

    return () => {
      ctaQuickRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleCtaMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ctaQuickRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    ctaQuickRef.current.x(Math.max(-6, Math.min(6, dx)));
    ctaQuickRef.current.y(Math.max(-4, Math.min(4, dy)));
  };

  const handleCtaLeave = () => {
    ctaQuickRef.current?.x(0);
    ctaQuickRef.current?.y(0);
  };

  return (
    <section ref={sectionRef} className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#0E0E0E] min-h-[380px] sm:min-h-[420px] lg:min-h-[440px] flex items-center"
        >
          {/* Cinematic rim-lit obsidian studio car backdrop with scroll parallax */}
          <div
            ref={mediaWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-6%] will-change-transform"
          >
            <img
              src="/assets/cta_obsidian_car.webp"
              alt=""
              draggable={false}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[76%_68%] sm:object-[right_62%]"
            />
          </div>

          {/* Measured directional scrims for razor-sharp WCAG text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0E0E] via-[#0E0E0E]/82 to-[#0E0E0E]/15 sm:via-[#0E0E0E]/68 lg:via-[#0E0E0E]/42 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/85 via-transparent to-[#0E0E0E]/40 sm:from-[#0E0E0E]/55 sm:to-transparent"
          />

          {/* Subtle ambient architectural arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 480"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
          >
            <circle
              ref={orbitRingRef}
              cx="885"
              cy="260"
              r="245"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              strokeDasharray="6 14"
            />
            <circle
              cx="885"
              cy="260"
              r="340"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </svg>

          {/* Left-anchored editorial content */}
          <div className="relative z-10 w-full px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="max-w-[500px] space-y-5">
              <p
                ref={(el) => {
                  revealRefs.current[0] = el;
                }}
                className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#B8B8B3]"
              >
                Marrakech · Casablanca · Fes · Rabat
              </p>

              <h2
                ref={(el) => {
                  revealRefs.current[1] = el;
                }}
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white [text-wrap:balance]"
              >
                Drive with Rifii Rent Car Today
              </h2>

              <p
                ref={(el) => {
                  revealRefs.current[2] = el;
                }}
                className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#C4C4BF] max-w-[440px]"
              >
                Lock in your Moroccan airport pickup with unlimited kilometers, Jawaz toll access,
                and zero counter wait.
              </p>

              <div
                ref={hairlineRef}
                aria-hidden="true"
                className="h-[1px] w-24 bg-white/20 origin-left"
              />

              <div
                ref={(el) => {
                  revealRefs.current[3] = el;
                }}
                className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-3"
              >
                <button
                  ref={ctaBtnRef}
                  type="button"
                  onClick={onBookDatesClick}
                  onMouseMove={handleCtaMove}
                  onMouseLeave={handleCtaLeave}
                  className="group inline-flex items-center justify-center gap-2.5 bg-white text-[#141414] text-[13.5px] font-semibold px-6 py-3 rounded-[11px] hover:bg-[#F2F2EF] active:scale-[0.98] transition-colors duration-150 shadow-[0_8px_24px_rgba(0,0,0,0.28)] whitespace-nowrap shrink-0 cursor-pointer min-h-[46px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E0E] focus-visible:ring-white will-change-transform"
                >
                  <span>Book your dates</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <span className="text-[12.5px] font-medium text-[#A8A8A3] whitespace-nowrap">
                  Terminal handoff · All-in MAD rates
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
