import { useEffect, useState } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatMadPrice,
  Vehicle,
} from '../data/fleet';

interface ReservationModalProps {
  vehicle: Vehicle | null;
  hubSelectLabel: string;
  pickupDate: string;
  returnDate: string;
  rentalDays: number;
  onClose: () => void;
  onLockDatesInForm: (vehicleId: string) => void;
}

export function ReservationModal({
  vehicle,
  hubSelectLabel,
  pickupDate,
  returnDate,
  rentalDays,
  onClose,
  onLockDatesInForm,
}: ReservationModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const photos = vehicle.secondaryImage
    ? [vehicle.image, vehicle.secondaryImage]
    : [vehicle.image];
  const currentPhoto = photos[activePhotoIndex] || vehicle.image;
  const whatsAppUrl = buildWhatsAppUrl({
    vehicle,
    hubName: hubSelectLabel,
    pickupDate,
    returnDate,
    days: rentalDays,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[540px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] bg-white border border-[#E6E6E4] rounded-[14px] sm:rounded-[16px] overflow-y-auto overscroll-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full bg-[#F2F2F0] overflow-hidden shrink-0">
          <img
            src={currentPhoto}
            alt={vehicle.alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${
              activePhotoIndex === 0 ? vehicle.imagePosition || 'object-center' : 'object-center'
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 text-[#141414] border border-[#E6E6E4] flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            <X className="w-4 h-4" />
          </button>

          {photos.length > 1 && (
            <div className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 flex items-center gap-1.5 bg-white/95 p-1 rounded-[8px] border border-[#E6E6E4]">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-[6px] transition-colors cursor-pointer ${
                    activePhotoIndex === idx
                      ? 'bg-[#141414] text-white'
                      : 'text-[#52524E] hover:text-[#141414]'
                  }`}
                >
                  View {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3
              id="reservation-modal-title"
              className="text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] text-[#141414]"
            >
              {vehicle.name}
            </h3>
            <div className="text-right shrink-0">
              <span className="font-mono tabular-nums text-[15px] sm:text-[17px] font-semibold text-[#141414] whitespace-nowrap">
                {formatMadPrice(vehicle.pricePerDay)} MAD/d
              </span>
            </div>
          </div>

          <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[12px] sm:text-[13px] text-[#6B6B68]">
            <span>{vehicle.fuel}</span>
            <span aria-hidden="true">·</span>
            <span>Boite : {vehicle.transmission}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Modèle : {vehicle.year}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Places : {vehicle.seats}</span>
          </div>

          <div className="mt-4 sm:mt-5 pt-4 border-t border-[#EAEAE8] flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-[11.5px] sm:text-[12px] text-[#52524E]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#141414] shrink-0" aria-hidden="true" />
              Unlimited kilometers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#141414] shrink-0" aria-hidden="true" />
              Jawaz toll access included
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#141414] shrink-0" aria-hidden="true" />
              Model guaranteed
            </span>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-[13px] font-semibold py-2.5 px-4 rounded-[8px] hover:bg-[#2A2A28] transition-colors whitespace-nowrap min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Continue to WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onLockDatesInForm(vehicle.id)}
              className="w-full sm:flex-1 inline-flex items-center justify-center bg-white text-[#141414] border border-[#E4E4E2] text-[13px] font-semibold py-2.5 px-4 rounded-[8px] hover:border-[#141414] hover:bg-[#FAFAFA] transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
            >
              Customize dates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
