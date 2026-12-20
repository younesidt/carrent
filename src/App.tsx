import { useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CtaBanner } from './components/CtaBanner';
import { FleetComparison } from './components/FleetComparison';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HubsSection } from './components/HubsSection';
import { Preloader } from './components/Preloader';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { PromoBar } from './components/PromoBar';
import { ReservationModal } from './components/ReservationModal';
import {
  addDaysToIsoDate,
  BOOKING_HUB_OPTIONS,
  calculateRentalDays,
  getTodayIsoDate,
  isValidIsoDate,
  Vehicle,
  VehicleCategory,
  VEHICLES,
} from './data/fleet';

export default function App() {
  const todayIso = getTodayIsoDate();
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>('All vehicles');
  const [selectedHubId, setSelectedHubId] = useState<string>('rifii-rent-car-agency');
  const [returnHubId, setReturnHubId] = useState<string>('rifii-rent-car-agency');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
  const [pickupDate, setPickupDate] = useState<string>(todayIso);
  const [pickupTime, setPickupTime] = useState<string>('10:00');
  const [returnDate, setReturnDate] = useState<string>(() => addDaysToIsoDate(todayIso, 3));
  const [returnTime, setReturnTime] = useState<string>('10:00');
  const [isDelivery, setIsDelivery] = useState<boolean>(false);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [modalVehicle, setModalVehicle] = useState<Vehicle | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const currentHub =
    BOOKING_HUB_OPTIONS.find((hub) => hub.id === selectedHubId) || BOOKING_HUB_OPTIONS[0];
  const rentalDays = calculateRentalDays(pickupDate, returnDate);

  const scrollToSection = (sectionId: string, focusName = false) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusName) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleSelectCategory = (category: VehicleCategory) => {
    setActiveCategory(category);
  };

  const handleExploreFleet = () => {
    setActiveCategory('All vehicles');
    scrollToSection('fleet');
  };

  const handleLockDatesInForm = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setModalVehicle(null);
    scrollToSection('book-dates', true);
  };

  const handlePickupDateChange = (nextPickup: string) => {
    setPickupDate(nextPickup);
    if (isValidIsoDate(nextPickup) && (!isValidIsoDate(returnDate) || returnDate <= nextPickup)) {
      setReturnDate(addDaysToIsoDate(nextPickup, 1));
    }
  };

  const handleResetBookingForm = () => {
    const freshToday = getTodayIsoDate();
    setSelectedVehicleId(VEHICLES[0].id);
    setSelectedHubId('rifii-rent-car-agency');
    setReturnHubId('rifii-rent-car-agency');
    setPickupDate(freshToday);
    setPickupTime('10:00');
    setReturnDate(addDaysToIsoDate(freshToday, 3));
    setReturnTime('10:00');
    setIsDelivery(false);
    setDeliveryAddress('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Preloader />
      <PromoBar onBookDatesClick={() => scrollToSection('book-dates', true)} />
      <Header
        onNavigateBookDates={() => scrollToSection('book-dates', true)}
        onExploreFleet={handleExploreFleet}
      />

      <main className="flex-1">
        <Hero onBookDatesClick={() => scrollToSection('book-dates', true)} />

        <FleetComparison
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          selectedHubName={currentHub.name}
          selectedHubSelectLabel={currentHub.selectLabel}
          pickupDate={pickupDate}
          returnDate={returnDate}
          rentalDays={rentalDays}
          onReserveClick={(vehicle) => setModalVehicle(vehicle)}
        />

        <HubsSection />

        <BookingSection
          selectedVehicleId={selectedVehicleId}
          onChangeVehicleId={setSelectedVehicleId}
          selectedHubId={selectedHubId}
          onChangeHubId={setSelectedHubId}
          returnHubId={returnHubId}
          onChangeReturnHubId={setReturnHubId}
          pickupDate={pickupDate}
          onChangePickupDate={handlePickupDateChange}
          pickupTime={pickupTime}
          onChangePickupTime={setPickupTime}
          returnDate={returnDate}
          onChangeReturnDate={setReturnDate}
          returnTime={returnTime}
          onChangeReturnTime={setReturnTime}
          isDelivery={isDelivery}
          onChangeIsDelivery={setIsDelivery}
          deliveryAddress={deliveryAddress}
          onChangeDeliveryAddress={setDeliveryAddress}
          rentalDays={rentalDays}
          nameInputRef={nameInputRef}
          onResetBookingForm={handleResetBookingForm}
          onOpenPrivacyPolicy={() => setIsPrivacyOpen(true)}
        />

        <CtaBanner onBookDatesClick={() => scrollToSection('book-dates', true)} />
      </main>

      <Footer
        onNavigateBookDates={() => scrollToSection('book-dates', true)}
        onOpenPrivacyPolicy={() => setIsPrivacyOpen(true)}
      />

      <ReservationModal
        vehicle={modalVehicle}
        hubSelectLabel={currentHub.selectLabel}
        pickupDate={pickupDate}
        returnDate={returnDate}
        rentalDays={rentalDays}
        onClose={() => setModalVehicle(null)}
        onLockDatesInForm={handleLockDatesInForm}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
}
