import { FormEvent, RefObject, useEffect, useRef, useState } from 'react';
import {
  CarFront,
  CheckCircle2,
  ChevronDown,
  Home,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import {
  addDaysToIsoDate,
  BOOKING_HUB_OPTIONS,
  buildWhatsAppUrl,
  formatDisplayDate,
  formatMadPrice,
  getTodayIsoDate,
  GOOGLE_SHEETS_WEBHOOK_URL,
  isValidIsoDate,
  VEHICLES,
} from '../data/fleet';

interface BookingSectionProps {
  selectedVehicleId: string;
  onChangeVehicleId: (id: string) => void;
  selectedHubId: string;
  onChangeHubId: (id: string) => void;
  returnHubId: string;
  onChangeReturnHubId: (id: string) => void;
  pickupDate: string;
  onChangePickupDate: (date: string) => void;
  pickupTime: string;
  onChangePickupTime: (time: string) => void;
  returnDate: string;
  onChangeReturnDate: (date: string) => void;
  returnTime: string;
  onChangeReturnTime: (time: string) => void;
  isDelivery: boolean;
  onChangeIsDelivery: (enabled: boolean) => void;
  deliveryAddress: string;
  onChangeDeliveryAddress: (address: string) => void;
  rentalDays: number;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onResetBookingForm: () => void;
  onOpenPrivacyPolicy: () => void;
}

interface BookingConfirmation {
  reference: string;
  vehicleName: string;
  pickupHubLabel: string;
  returnHubLabel: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  deliveryAddress?: string;
  days: number;
  totalMad: number;
  customerName: string;
  phone: string;
  whatsAppUrl: string;
}

type FieldKey =
  | 'vehicle'
  | 'name'
  | 'phone'
  | 'pickupHub'
  | 'returnHub'
  | 'deliveryAddress'
  | 'pickupDate'
  | 'pickupTime'
  | 'returnDate'
  | 'returnTime';

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function BookingSection({
  selectedVehicleId,
  onChangeVehicleId,
  selectedHubId,
  onChangeHubId,
  returnHubId,
  onChangeReturnHubId,
  pickupDate,
  onChangePickupDate,
  pickupTime,
  onChangePickupTime,
  returnDate,
  onChangeReturnDate,
  returnTime,
  onChangeReturnTime,
  isDelivery,
  onChangeIsDelivery,
  deliveryAddress,
  onChangeDeliveryAddress,
  rentalDays,
  nameInputRef,
  onResetBookingForm,
  onOpenPrivacyPolicy,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const deliveryAddressInputRef = useRef<HTMLInputElement>(null);
  const pickupInputRef = useRef<HTMLInputElement>(null);
  const pickupTimeInputRef = useRef<HTMLInputElement>(null);
  const returnInputRef = useRef<HTMLInputElement>(null);
  const returnTimeInputRef = useRef<HTMLInputElement>(null);
  const shouldFocusDeliveryRef = useRef(false);

  useEffect(() => {
    if (isDelivery && shouldFocusDeliveryRef.current) {
      shouldFocusDeliveryRef.current = false;
      deliveryAddressInputRef.current?.focus();
    }
  }, [isDelivery]);

  const todayIso = getTodayIsoDate();
  const minReturnDate = addDaysToIsoDate(
    isValidIsoDate(pickupDate) && pickupDate >= todayIso ? pickupDate : todayIso,
    1
  );

  const selectedVehicle = VEHICLES.find((v) => v.id === selectedVehicleId);
  const selectedPickupHub = BOOKING_HUB_OPTIONS.find((h) => h.id === selectedHubId);
  const selectedReturnHub = BOOKING_HUB_OPTIONS.find((h) => h.id === returnHubId);

  const clearFieldError = (field: FieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const validateForm = (): Partial<Record<FieldKey, string>> => {
    const errors: Partial<Record<FieldKey, string>> = {};
    const currentToday = getTodayIsoDate();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = deliveryAddress.trim();

    if (!selectedVehicle) {
      errors.vehicle = 'Please choose a vehicle.';
    }

    if (!trimmedName) {
      errors.name = 'Full name is required.';
    } else if (trimmedName.length < 2 || !/[a-zA-Z\u00C0-\u024F\u0600-\u06FF]/.test(trimmedName)) {
      errors.name = 'Enter a valid full name (at least 2 letters).';
    }

    if (!trimmedPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!/^\d{8,15}$/.test(trimmedPhone)) {
      errors.phone = 'Enter a valid phone number (8–15 digits, numbers only).';
    }

    if (!isDelivery && !selectedPickupHub) {
      errors.pickupHub = 'Please choose a pickup hub.';
    }

    if (!selectedReturnHub) {
      errors.returnHub = 'Please choose a return hub.';
    }

    if (isDelivery && trimmedAddress.length < 5) {
      errors.deliveryAddress = 'Please enter your delivery address.';
    }

    if (!pickupDate || !isValidIsoDate(pickupDate)) {
      errors.pickupDate = 'Select a valid pickup date.';
    } else if (pickupDate < currentToday) {
      errors.pickupDate = 'Pickup date cannot be before today.';
    }

    if (!TIME_PATTERN.test(pickupTime)) {
      errors.pickupTime = 'Select a valid pickup time.';
    }

    if (!returnDate || !isValidIsoDate(returnDate)) {
      errors.returnDate = 'Select a valid return date.';
    } else if (returnDate < currentToday) {
      errors.returnDate = 'Return date cannot be before today.';
    } else if (isValidIsoDate(pickupDate) && returnDate === pickupDate) {
      errors.returnDate = 'Return date cannot be the same as pickup date.';
    } else if (isValidIsoDate(pickupDate) && returnDate < pickupDate) {
      errors.returnDate = 'Return date must be after pickup date.';
    }

    if (!TIME_PATTERN.test(returnTime)) {
      errors.returnTime = 'Select a valid return time.';
    }

    return errors;
  };

  const handlePickupChange = (value: string) => {
    onChangePickupDate(value);
    setConfirmation(null);

    if (!value || !isValidIsoDate(value)) {
      setFieldErrors((prev) => ({ ...prev, pickupDate: 'Select a valid pickup date.' }));
      return;
    }

    if (value < todayIso) {
      setFieldErrors((prev) => ({
        ...prev,
        pickupDate: 'Pickup date cannot be before today.',
      }));
      return;
    }

    clearFieldError('pickupDate');
    clearFieldError('returnDate');
  };

  const handleReturnChange = (value: string) => {
    onChangeReturnDate(value);
    setConfirmation(null);

    if (!value || !isValidIsoDate(value)) {
      setFieldErrors((prev) => ({ ...prev, returnDate: 'Select a valid return date.' }));
      return;
    }

    if (value < todayIso) {
      setFieldErrors((prev) => ({
        ...prev,
        returnDate: 'Return date cannot be before today.',
      }));
      return;
    }

    if (isValidIsoDate(pickupDate) && value === pickupDate) {
      setFieldErrors((prev) => ({
        ...prev,
        returnDate: 'Return date cannot be the same as pickup date.',
      }));
      return;
    }

    if (isValidIsoDate(pickupDate) && value < pickupDate) {
      setFieldErrors((prev) => ({
        ...prev,
        returnDate: 'Return date must be after pickup date.',
      }));
      return;
    }

    clearFieldError('returnDate');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    const errors = validateForm();
    if (
      Object.keys(errors).length > 0 ||
      !selectedVehicle ||
      (!isDelivery && !selectedPickupHub) ||
      !selectedReturnHub
    ) {
      setFieldErrors(errors);
      if (errors.name) {
        nameInputRef.current?.focus();
      } else if (errors.phone) {
        phoneInputRef.current?.focus();
      } else if (errors.deliveryAddress) {
        deliveryAddressInputRef.current?.focus();
      } else if (errors.pickupDate) {
        pickupInputRef.current?.focus();
      } else if (errors.pickupTime) {
        pickupTimeInputRef.current?.focus();
      } else if (errors.returnDate) {
        returnInputRef.current?.focus();
      } else if (errors.returnTime) {
        returnTimeInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = isDelivery ? deliveryAddress.trim() : '';
    const effectivePickupHub = isDelivery
      ? trimmedAddress
      : selectedPickupHub!.selectLabel;
    const reference = `LM-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalMad = selectedVehicle.pricePerDay * rentalDays;
    const combinedHubLabel =
      effectivePickupHub === selectedReturnHub.selectLabel
        ? effectivePickupHub
        : `${effectivePickupHub} → ${selectedReturnHub.selectLabel}`;

    const whatsAppUrl = buildWhatsAppUrl({
      vehicle: selectedVehicle,
      hubName: isDelivery ? 'Delivery to address' : selectedPickupHub!.selectLabel,
      returnHubName: selectedReturnHub.selectLabel,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      deliveryAddress: trimmedAddress || undefined,
      days: rentalDays,
      customerName: trimmedName,
      phone: trimmedPhone,
    });

    const formattedPickup = formatDisplayDate(pickupDate);
    const formattedReturn = formatDisplayDate(returnDate);

    const payload = {
      vehicle: selectedVehicle.name,
      Name: trimmedName,
      'Phone Number': trimmedPhone,
      'Pickup hub': effectivePickupHub,
      'Return hub': selectedReturnHub.selectLabel,
      'Pickup date': formattedPickup,
      'Pickup time': pickupTime,
      'Return Date': formattedReturn,
      'Return time': returnTime,
      'Amount en DH': totalMad,
      'Pickup & return hub': combinedHubLabel,
      'Return date': formattedReturn,
      Delivery: isDelivery ? 'Yes' : 'No',
      'Delivery address': trimmedAddress,
      Days: rentalDays,
      'Total MAD': totalMad,
      'Total  MAD': totalMad,
      reference,
      dailyRateMad: selectedVehicle.pricePerDay,
      hub: combinedHubLabel,
      pickupHub: effectivePickupHub,
      returnHub: selectedReturnHub.selectLabel,
      name: trimmedName,
      phone: trimmedPhone,
      pickupDate: formattedPickup,
      pickupTime,
      returnDate: formattedReturn,
      returnTime,
      deliveryRequested: isDelivery,
      deliveryAddress: trimmedAddress,
      days: rentalDays,
      totalMad,
      submittedAt: new Date().toISOString(),
    };

    const queryParams = new URLSearchParams({
      vehicle: selectedVehicle.name,
      Name: trimmedName,
      'Phone Number': trimmedPhone,
      'Pickup hub': effectivePickupHub,
      'Return hub': selectedReturnHub.selectLabel,
      'Pickup date': formattedPickup,
      'Pickup time': pickupTime,
      'Return Date': formattedReturn,
      'Return time': returnTime,
      'Amount en DH': String(totalMad),
      'Pickup & return hub': combinedHubLabel,
      'Return date': formattedReturn,
      Delivery: isDelivery ? 'Yes' : 'No',
      'Delivery address': trimmedAddress,
      Days: String(rentalDays),
      'Total MAD': String(totalMad),
      'Total  MAD': String(totalMad),
      name: trimmedName,
      phone: trimmedPhone,
      hub: combinedHubLabel,
      pickupHub: effectivePickupHub,
      returnHub: selectedReturnHub.selectLabel,
      pickupDate: formattedPickup,
      pickupTime,
      returnDate: formattedReturn,
      returnTime,
      deliveryRequested: String(isDelivery),
      deliveryAddress: trimmedAddress,
      days: String(rentalDays),
      totalMad: String(totalMad),
      reference,
    });

    setIsSubmitting(true);
    try {
      await fetch(`${GOOGLE_SHEETS_WEBHOOK_URL}?${queryParams.toString()}`, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      setConfirmation({
        reference,
        vehicleName: selectedVehicle.name,
        pickupHubLabel: isDelivery ? trimmedAddress : selectedPickupHub!.selectLabel,
        returnHubLabel: selectedReturnHub.selectLabel,
        pickupDate,
        pickupTime,
        returnDate,
        returnTime,
        deliveryAddress: trimmedAddress || undefined,
        days: rentalDays,
        totalMad,
        customerName: trimmedName,
        phone: trimmedPhone,
        whatsAppUrl,
      });

      setCustomerName('');
      setPhone('');
      setFieldErrors({});
      onResetBookingForm();
    } catch {
      setSubmitError(
        'Unable to submit your booking right now. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const firstErrorText = Object.values(fieldErrors)[0] || submitError;

  return (
    <section id="book-dates" className="bg-[#F4F4F2] py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="space-y-2.5">
          <h2 className="text-[24px] sm:text-[29px] font-bold tracking-[-0.025em] leading-[1.18] text-[#141414] [text-wrap:balance]">
            Lock in your pickup dates
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#52524E] leading-[1.55]">
            Choose your pickup and return hubs, exact times, or request direct delivery to your
            address anywhere in Morocco.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 bg-white border border-[#E6E6E4] rounded-[16px] p-5 sm:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
        >
          {/* Row 1: 3 Equal Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <div>
              <label
                htmlFor="booking-vehicle"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Choose a vehicle
              </label>
              <div className="relative">
                <CarFront
                  className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="booking-vehicle"
                  required
                  value={selectedVehicleId}
                  onChange={(e) => {
                    onChangeVehicleId(e.target.value);
                    setConfirmation(null);
                    clearFieldError('vehicle');
                  }}
                  aria-invalid={Boolean(fieldErrors.vehicle)}
                  className={`w-full appearance-none bg-white border rounded-[8px] pl-10 pr-9 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors cursor-pointer ${
                    fieldErrors.vehicle
                      ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                      : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                  }`}
                >
                  {VEHICLES.map((vehicle) => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.name} — {formatMadPrice(vehicle.pricePerDay)} MAD/d
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[#52524E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-name"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Your Name
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setConfirmation(null);
                    clearFieldError('name');
                  }}
                  placeholder="e.g. Youssef El Amrani"
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`w-full bg-white border rounded-[8px] pl-10 pr-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#8E8E8A] focus:outline-none focus:ring-1 transition-colors ${
                    fieldErrors.name
                      ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                      : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                  }`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={phoneInputRef}
                  id="booking-phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={15}
                  required
                  value={phone}
                  onKeyDown={(e) => {
                    if (
                      e.key.length === 1 &&
                      !e.ctrlKey &&
                      !e.metaKey &&
                      !e.altKey &&
                      !/^\d$/.test(e.key)
                    ) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const numericOnly = e.target.value.replace(/\D/g, '').slice(0, 15);
                    setPhone(numericOnly);
                    setConfirmation(null);
                    clearFieldError('phone');
                  }}
                  placeholder="0612345678"
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className={`w-full bg-white border rounded-[8px] pl-10 pr-3.5 py-2.5 font-mono tabular-nums text-[14px] text-[#141414] placeholder:text-[#8E8E8A] focus:outline-none focus:ring-1 transition-colors ${
                    fieldErrors.phone
                      ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                      : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Row 2: Separate Pickup Hub & Return Hub */}
          <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label
                htmlFor="booking-pickup-hub"
                className={`block text-[12px] font-medium mb-1.5 transition-colors ${
                  isDelivery ? 'text-[#8E8E8A]' : 'text-[#52524E]'
                }`}
              >
                Pickup hub
              </label>
              <div className="relative">
                <MapPin
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                    isDelivery ? 'text-[#A8A8A4]' : 'text-[#52524E]'
                  }`}
                  aria-hidden="true"
                />
                <select
                  id="booking-pickup-hub"
                  required={!isDelivery}
                  disabled={isDelivery}
                  value={isDelivery ? '__delivery__' : selectedHubId}
                  onChange={(e) => {
                    onChangeHubId(e.target.value);
                    setConfirmation(null);
                    clearFieldError('pickupHub');
                  }}
                  aria-invalid={Boolean(!isDelivery && fieldErrors.pickupHub)}
                  className={`w-full appearance-none border rounded-[8px] pl-10 pr-9 py-2.5 text-[14px] focus:outline-none focus:ring-1 transition-colors ${
                    isDelivery
                      ? 'bg-[#F4F4F2] border-[#E6E6E4] text-[#8E8E8A] cursor-not-allowed'
                      : fieldErrors.pickupHub
                        ? 'bg-white border-[#B42318] text-[#141414] focus:border-[#B42318] focus:ring-[#B42318] cursor-pointer'
                        : 'bg-white border-[#E2E2DF] text-[#141414] focus:border-[#141414] focus:ring-[#141414] cursor-pointer'
                  }`}
                >
                  {isDelivery ? (
                    <option value="__delivery__">Delivery to your address</option>
                  ) : (
                    BOOKING_HUB_OPTIONS.map((hub) => (
                      <option key={hub.id} value={hub.id}>
                        {hub.selectLabel}
                      </option>
                    ))
                  )}
                </select>
                <ChevronDown
                  className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                    isDelivery ? 'text-[#A8A8A4]' : 'text-[#52524E]'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-return-hub"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Return hub
              </label>
              <div className="relative">
                <MapPin
                  className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="booking-return-hub"
                  required
                  value={returnHubId}
                  onChange={(e) => {
                    onChangeReturnHubId(e.target.value);
                    setConfirmation(null);
                    clearFieldError('returnHub');
                  }}
                  aria-invalid={Boolean(fieldErrors.returnHub)}
                  className={`w-full appearance-none bg-white border rounded-[8px] pl-10 pr-9 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors cursor-pointer ${
                    fieldErrors.returnHub
                      ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                      : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                  }`}
                >
                  {BOOKING_HUB_OPTIONS.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.selectLabel}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[#52524E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Optional Delivery Toggle & Address Field */}
          <div className="mt-4 sm:mt-5">
            <label
              htmlFor="booking-delivery-toggle"
              className="inline-flex items-center gap-2.5 cursor-pointer select-none group"
            >
              <input
                id="booking-delivery-toggle"
                type="checkbox"
                checked={isDelivery}
                onChange={(e) => {
                  const checked = e.target.checked;
                  if (checked) {
                    shouldFocusDeliveryRef.current = true;
                    clearFieldError('pickupHub');
                  } else {
                    clearFieldError('deliveryAddress');
                  }
                  onChangeIsDelivery(checked);
                  setConfirmation(null);
                }}
                className="w-4 h-4 rounded-[4px] border-[#C8C8C4] accent-[#141414] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
              />
              <span className="text-[13px] font-medium text-[#141414] group-hover:underline underline-offset-4">
                Deliver the car to my address
              </span>
              <span className="text-[12px] text-[#71716D] hidden sm:inline">
                (Hotel, riad, or home delivery)
              </span>
            </label>

            {isDelivery && (
              <div className="mt-3">
                <label
                  htmlFor="booking-delivery-address"
                  className="block text-[12px] font-medium text-[#52524E] mb-1.5"
                >
                  Delivery address
                </label>
                <div className="relative">
                  <Home
                    className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={deliveryAddressInputRef}
                    id="booking-delivery-address"
                    type="text"
                    required={isDelivery}
                    value={deliveryAddress}
                    onChange={(e) => {
                      onChangeDeliveryAddress(e.target.value);
                      setConfirmation(null);
                      clearFieldError('deliveryAddress');
                    }}
                    placeholder="e.g. Avenue Mohammed V, Résidence Les Palmiers, Marrakech"
                    autoComplete="street-address"
                    aria-invalid={Boolean(fieldErrors.deliveryAddress)}
                    className={`w-full bg-white border rounded-[8px] pl-10 pr-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#8E8E8A] focus:outline-none focus:ring-1 transition-colors ${
                      fieldErrors.deliveryAddress
                        ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                        : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Row 4: Pickup Date, Pickup Time, Return Date, Return Time, Book now CTA */}
          <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-end">
            <div className="lg:col-span-3">
              <label
                htmlFor="booking-pickup-date"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Pickup date
              </label>
              <input
                ref={pickupInputRef}
                id="booking-pickup-date"
                type="date"
                required
                min={todayIso}
                value={pickupDate}
                onChange={(e) => handlePickupChange(e.target.value)}
                aria-invalid={Boolean(fieldErrors.pickupDate)}
                className={`w-full bg-white border rounded-[8px] px-3.5 py-2.5 font-mono tabular-nums text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors ${
                  fieldErrors.pickupDate
                    ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                    : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                }`}
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="booking-pickup-time"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Pickup time
              </label>
              <input
                ref={pickupTimeInputRef}
                id="booking-pickup-time"
                type="time"
                required
                value={pickupTime}
                onChange={(e) => {
                  onChangePickupTime(e.target.value);
                  setConfirmation(null);
                  clearFieldError('pickupTime');
                }}
                aria-invalid={Boolean(fieldErrors.pickupTime)}
                className={`w-full bg-white border rounded-[8px] px-3.5 py-2.5 font-mono tabular-nums text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors ${
                  fieldErrors.pickupTime
                    ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                    : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                }`}
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="booking-return-date"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Return date
              </label>
              <input
                ref={returnInputRef}
                id="booking-return-date"
                type="date"
                required
                min={minReturnDate}
                value={returnDate}
                onChange={(e) => handleReturnChange(e.target.value)}
                aria-invalid={Boolean(fieldErrors.returnDate)}
                className={`w-full bg-white border rounded-[8px] px-3.5 py-2.5 font-mono tabular-nums text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors ${
                  fieldErrors.returnDate
                    ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                    : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                }`}
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="booking-return-time"
                className="block text-[12px] font-medium text-[#52524E] mb-1.5"
              >
                Return time
              </label>
              <input
                ref={returnTimeInputRef}
                id="booking-return-time"
                type="time"
                required
                value={returnTime}
                onChange={(e) => {
                  onChangeReturnTime(e.target.value);
                  setConfirmation(null);
                  clearFieldError('returnTime');
                }}
                aria-invalid={Boolean(fieldErrors.returnTime)}
                className={`w-full bg-white border rounded-[8px] px-3.5 py-2.5 font-mono tabular-nums text-[14px] text-[#141414] focus:outline-none focus:ring-1 transition-colors ${
                  fieldErrors.returnTime
                    ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]'
                    : 'border-[#E2E2DF] focus:border-[#141414] focus:ring-[#141414]'
                }`}
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-[14px] font-semibold py-2.5 px-5 rounded-[8px] hover:bg-[#2A2A28] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 whitespace-nowrap cursor-pointer min-h-[43px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Book now</span>
                )}
              </button>
            </div>
          </div>

          <p className="mt-4 text-[12px] text-[#71716D] leading-[1.5]">
            Your information will be used by Rifii Rent Car to respond to your booking request. See
            our{' '}
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="text-[#141414] font-medium underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-sm"
            >
              Privacy Policy
            </button>{' '}
            for details.
          </p>

          {firstErrorText && (
            <p
              role="alert"
              className="mt-4 text-[13px] font-medium text-[#B42318] bg-[#FEF3F2] border border-[#FECDCA] rounded-[8px] px-3.5 py-2.5"
            >
              {firstErrorText}
            </p>
          )}

          {confirmation && (
            <div
              role="status"
              className="mt-5 rounded-[12px] bg-[#FAFAFA] border border-[#E2E2DF] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#141414] font-semibold text-[14px]">
                  <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                  <span>
                    Dates held for {confirmation.customerName} ({confirmation.reference})
                  </span>
                </div>
                <p className="text-[13px] text-[#52524E]">
                  {confirmation.vehicleName} ·{' '}
                  <span className="text-[#141414]">
                    {confirmation.deliveryAddress
                      ? `Delivery: ${confirmation.pickupHubLabel}`
                      : confirmation.pickupHubLabel}
                  </span>{' '}
                  (
                  <span className="font-mono tabular-nums text-[#141414]">
                    {formatDisplayDate(confirmation.pickupDate)} {confirmation.pickupTime}
                  </span>
                  ) → <span className="text-[#141414]">{confirmation.returnHubLabel}</span> (
                  <span className="font-mono tabular-nums text-[#141414]">
                    {formatDisplayDate(confirmation.returnDate)} {confirmation.returnTime}
                  </span>
                  ) · {confirmation.days} {confirmation.days === 1 ? 'day' : 'days'} · Total:{' '}
                  <strong className="font-mono tabular-nums text-[#141414]">
                    {formatMadPrice(confirmation.totalMad)} MAD
                  </strong>
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={confirmation.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#141414] text-white text-[13px] font-semibold px-4 py-2 rounded-[8px] hover:bg-[#2A2A28] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirm on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
