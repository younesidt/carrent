import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

export function Preloader() {
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 150 : 650;
    const fadeDuration = prefersReducedMotion ? 150 : 400;
    const maxWaitDuration = 1600;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';
    let dismissed = false;
    let fadeTimer: number | undefined;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      document.body.style.overflow = previousOverflow;
      setIsFading(true);
      fadeTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, fadeDuration);
    };

    const tryDismiss = () => {
      if (minElapsed && pageLoaded) {
        dismiss();
      }
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, minDuration);

    const maxTimer = window.setTimeout(() => {
      dismiss();
    }, maxWaitDuration);

    const handleLoad = () => {
      pageLoaded = true;
      tryDismiss();
    };

    if (!pageLoaded) {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      if (fadeTimer !== undefined) {
        window.clearTimeout(fadeTimer);
      }
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Rifii Rent Car"
      aria-live="polite"
      className={`fixed inset-0 z-50 bg-white flex flex-col items-center justify-center px-6 transition-opacity duration-400 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <BrandLogo className="text-[22px] sm:text-[25px] leading-[28px] sm:leading-[30px] tracking-[-0.5px]" />
        <div className="w-32 sm:w-36 h-[2px] bg-[#EAEAE8] rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-[#141414] rounded-full animate-preloader-slide" />
        </div>
      </div>
    </div>
  );
}
