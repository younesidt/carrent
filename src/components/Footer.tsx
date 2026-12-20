import { FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SUPPORT_PHONE_DISPLAY } from '../data/fleet';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigateBookDates: () => void;
  onOpenPrivacyPolicy: () => void;
}

export function Footer({ onNavigateBookDates, onOpenPrivacyPolicy }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setEmailError('Please enter a valid e-mail address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-[#EAEAE8] py-12 sm:py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left Column: Brand + Support Info */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              aria-label="Rifii Rent Car back to top"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              <BrandLogo />
            </a>
            <p className="text-[13px] leading-[1.6] text-[#52524E] max-w-[290px]">
              Transparent terminal-side rentals across Marrakech. 24/7 support:{' '}
              <a
                href="tel:+212622222222"
                className="font-mono tabular-nums text-[#141414] hover:underline whitespace-nowrap"
              >
                {SUPPORT_PHONE_DISPLAY}
              </a>
            </p>
          </div>

          {/* Center Column: Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-3 flex flex-col gap-3 text-[13px] font-medium text-[#3B3B38]"
          >
            <a
              href="#fleet"
              className="hover:text-[#141414] transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Fleet
            </a>
            <a
              href="#hubs"
              className="hover:text-[#141414] transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Hubs
            </a>
            <button
              type="button"
              onClick={onNavigateBookDates}
              className="text-left hover:text-[#141414] transition-colors w-fit cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Book dates
            </button>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="text-left hover:text-[#141414] transition-colors w-fit cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Privacy Policy
            </button>
          </nav>

          {/* Right Column: Newsletter */}
          <div className="md:col-span-4">
            <label
              htmlFor="newsletter-email"
              className="block text-[13px] font-semibold text-[#141414] mb-3"
            >
              Subscribe to News
            </label>
            <form onSubmit={handleSubscribe} noValidate className="relative">
              <div className="flex items-center bg-[#F4F4F2] border border-transparent focus-within:border-[#141414] rounded-[8px] transition-colors">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your e-mail"
                  autoComplete="email"
                  className="w-full bg-transparent px-4 py-2.5 text-[13px] text-[#141414] placeholder:text-[#787874] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-3.5 py-2.5 text-[#141414] hover:opacity-70 transition-opacity cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-r-[8px]"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {emailError && (
                <p role="alert" className="mt-2 text-[12px] text-[#B42318]">
                  {emailError}
                </p>
              )}
              {subscribed && (
                <p
                  role="status"
                  className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#141414] font-medium"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Subscribed to Rifii Rent Car fleet updates.</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
