import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SUPPORT_PHONE_DISPLAY } from '../data/fleet';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
    >
      <div
        className="fixed inset-0 bg-[#141414]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[640px] max-h-[85vh] flex flex-col bg-white border border-[#E6E6E4] rounded-[16px] shadow-[0_24px_60px_rgba(0,0,0,0.16)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EAEAE8] shrink-0">
          <div>
            <h2
              id="privacy-policy-title"
              className="text-[20px] font-bold tracking-[-0.02em] text-[#141414]"
            >
              Privacy Policy
            </h2>
            <p className="text-[12px] text-[#71716D] mt-0.5">Rifii Rent Car · Morocco</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="p-2 rounded-[8px] text-[#52524E] hover:text-[#141414] hover:bg-[#F4F4F2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-5 text-[14px] leading-[1.65] text-[#3B3B38]">
          <section className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-[#141414]">1. Information We Collect</h3>
            <p>
              When you submit a booking request on our website, we collect your name, phone number,
              selected vehicle, pickup and return hub or delivery address, and requested rental
              dates and times.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-[#141414]">
              2. How We Use Your Information
            </h3>
            <p>
              Your information is used strictly by <strong>Rifii Rent Car</strong> to respond to your
              booking request, confirm vehicle availability and pricing, and coordinate pickup,
              delivery, or return via phone or WhatsApp.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-[#141414]">
              3. Data Storage &amp; Sharing
            </h3>
            <p>
              Booking requests are recorded securely for our reservations team so we can process
              your rental. We do not sell, rent, or share your personal information with third
              parties for marketing purposes.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-[#141414]">4. Your Rights</h3>
            <p>
              You may request access to, correction of, or deletion of your booking information at
              any time by contacting our support team.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-[#141414]">5. Contact Us</h3>
            <p>
              For privacy questions or data requests, reach Rifii Rent Car 24/7 support at{' '}
              <a
                href="tel:+212622222222"
                className="font-mono tabular-nums text-[#141414] underline underline-offset-4 hover:opacity-75"
              >
                {SUPPORT_PHONE_DISPLAY}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="px-6 py-4 border-t border-[#EAEAE8] bg-[#FAFAFA] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center bg-[#141414] text-white text-[13px] font-semibold px-5 py-2 rounded-[8px] hover:bg-[#2A2A28] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
