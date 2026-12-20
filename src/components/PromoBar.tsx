import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface PromoBarProps {
  onBookDatesClick: () => void;
}

export function PromoBar({ onBookDatesClick }: PromoBarProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-40 bg-[#141414] text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto pl-3 pr-8 sm:px-12 py-1.5 sm:py-2 flex items-center justify-center text-center">
        <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-2.5 min-w-0 text-[11px] sm:text-[12.5px] leading-none">
          <span className="font-medium text-white/95 truncate">
            <span className="sm:hidden">10% off 7+ days · Free pickup</span>
            <span className="hidden sm:inline">
              Save 10% on 7+ day rentals · Free terminal pickup &amp; Jawaz toll included
            </span>
          </span>
          <button
            type="button"
            onClick={onBookDatesClick}
            className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          >
            <span>Book now</span>
            <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 p-1.5 text-white/65 hover:text-white transition-colors rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
