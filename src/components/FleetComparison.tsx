import { useState } from 'react';
import { CarFront } from 'lucide-react';
import {
  buildWhatsAppUrl,
  FILTER_TABS,
  formatMadPrice,
  VEHICLES,
  Vehicle,
  VehicleCategory,
} from '../data/fleet';

interface FleetComparisonProps {
  activeCategory: VehicleCategory;
  onSelectCategory: (category: VehicleCategory) => void;
  selectedHubName: string;
  selectedHubSelectLabel: string;
  pickupDate: string;
  returnDate: string;
  rentalDays: number;
  onReserveClick: (vehicle: Vehicle) => void;
}

function VehicleImage({ vehicle }: { vehicle: Vehicle }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F4F2] to-[#E9E9E6] text-[#52524E] p-4 text-center">
        <CarFront className="w-8 h-8 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="text-[13px] font-medium text-[#141414]">{vehicle.name}</span>
      </div>
    );
  }

  return (
    <img
      src={vehicle.image}
      alt={vehicle.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${vehicle.imagePosition || 'object-center'} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
    />
  );
}

export function FleetComparison({
  activeCategory,
  onSelectCategory,
  selectedHubName,
  selectedHubSelectLabel,
  pickupDate,
  returnDate,
  rentalDays,
  onReserveClick,
}: FleetComparisonProps) {
  const filteredVehicles =
    activeCategory === 'All vehicles'
      ? VEHICLES
      : VEHICLES.filter((v) => v.categories.includes(activeCategory));

  return (
    <section
      id="fleet"
      className="bg-[#FAFAFA] py-14 sm:py-16 lg:py-20 border-t border-[#F0F0EE]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="space-y-2.5">
          <h2 className="text-[24px] sm:text-[29px] font-bold tracking-[-0.025em] leading-[1.18] text-[#141414] [text-wrap:balance]">
            Compare available vehicles
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#52524E] leading-[1.55]">
            All-in daily rates for{' '}
            <strong className="font-mono font-semibold text-[#141414] tabular-nums">
              {selectedHubName} · {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
            </strong>
            . Model guaranteed, no &ldquo;or similar&rdquo; surprises.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter available vehicles by category"
          className="mt-6 flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab)}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-[6px] border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                  isActive
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#141414] border-[#E4E4E2] hover:border-[#141414]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Vehicle Cards Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="group bg-white border border-[#E6E6E4] rounded-[14px] p-4 flex flex-col transition-all duration-200 hover:border-[#CBCBC8] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)]"
            >
              <button
                type="button"
                onClick={() => onReserveClick(vehicle)}
                aria-label={`Inspect ${vehicle.name} details`}
                className="relative aspect-[16/10] w-full rounded-t-[10px] rounded-b-none overflow-hidden bg-[#F2F2F0] mb-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                <VehicleImage vehicle={vehicle} />
              </button>

              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#141414]">
                  {vehicle.name}
                </h3>
                <span className="font-mono tabular-nums text-[15px] sm:text-[16px] font-semibold text-[#141414] whitespace-nowrap shrink-0">
                  {formatMadPrice(vehicle.pricePerDay)} MAD/d
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-y-2 gap-x-4 text-[13px] text-[#6B6B68] mb-5">
                <div>
                  <dt className="sr-only">Fuel type</dt>
                  <dd>{vehicle.fuel}</dd>
                </div>
                <div>
                  <dt className="inline">Modèle : </dt>
                  <dd className="inline tabular-nums">{vehicle.year}</dd>
                </div>
                <div>
                  <dt className="inline">Boite : </dt>
                  <dd className="inline">{vehicle.transmission}</dd>
                </div>
                <div>
                  <dt className="inline">Places : </dt>
                  <dd className="inline tabular-nums">{vehicle.seats}</dd>
                </div>
              </dl>

              <a
                href={buildWhatsAppUrl({
                  vehicle,
                  hubName: selectedHubSelectLabel,
                  pickupDate,
                  returnDate,
                  days: rentalDays,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-[13px] font-semibold py-2.5 px-4 rounded-[8px] hover:bg-[#2A2A28] active:scale-[0.99] transition-all duration-150 whitespace-nowrap min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141414]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                <span>Reserve via WhatsApp</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
