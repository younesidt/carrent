import { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onNavigateBookDates: () => void;
  onExploreFleet: () => void;
}

export function Header({ onNavigateBookDates, onExploreFleet }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#EAEAE8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          aria-label="Rifii Rent Car home"
          className="inline-flex items-center min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
        >
          <BrandLogo className="text-[16px] sm:text-[24px] leading-[20px] sm:leading-[30px] tracking-[-0.5px]" />
        </a>

        {/* Desktop Nav Links + Primary CTA */}
        <div className="hidden md:flex items-center gap-7 shrink-0">
          <nav aria-label="Primary navigation" className="flex items-center gap-7 text-[14px] font-medium text-[#3B3B38]">
            <a
              href="#fleet"
              className="hover:text-[#141414] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#141414] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Fleet
            </a>
            <a
              href="#hubs"
              className="hover:text-[#141414] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#141414] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Hubs
            </a>
            <button
              type="button"
              onClick={onExploreFleet}
              className="hover:text-[#141414] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#141414] hover:after:w-full after:transition-all after:duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Explore fleet
            </button>
          </nav>

          <button
            type="button"
            onClick={onNavigateBookDates}
            className="inline-flex items-center gap-2 bg-[#141414] text-white text-[13px] font-semibold px-4 py-2.5 rounded-[8px] hover:bg-[#2A2A28] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book dates</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onNavigateBookDates}
            className="inline-flex items-center gap-1 bg-[#141414] text-white text-[11px] font-semibold px-2 py-1 rounded-[6px] hover:bg-[#2A2A28] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[28px]"
          >
            <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Book dates</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-1 rounded-[6px] border border-[#E6E6E4] text-[#141414] hover:bg-[#F5F5F3] transition-colors min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EAEAE8] bg-white px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="#fleet"
              onClick={handleLinkClick}
              className="py-2.5 px-2 text-[15px] font-medium text-[#141414] rounded-lg hover:bg-[#F5F5F3] transition-colors"
            >
              Fleet
            </a>
            <a
              href="#hubs"
              onClick={handleLinkClick}
              className="py-2.5 px-2 text-[15px] font-medium text-[#141414] rounded-lg hover:bg-[#F5F5F3] transition-colors"
            >
              Hubs
            </a>
            <button
              type="button"
              onClick={() => {
                handleLinkClick();
                onExploreFleet();
              }}
              className="text-left py-2.5 px-2 text-[15px] font-medium text-[#141414] rounded-lg hover:bg-[#F5F5F3] transition-colors cursor-pointer"
            >
              Explore fleet
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
