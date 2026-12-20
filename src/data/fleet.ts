export type VehicleCategory =
  | 'All vehicles'
  | 'Electric'
  | 'Executive sedan'
  | 'SUV & 4×4'
  | 'Compact'
  | 'Luxury';

export interface Vehicle {
  id: string;
  name: string;
  pricePerDay: number;
  fuel: string;
  transmission: string;
  year: number;
  seats: number;
  image: string;
  secondaryImage?: string;
  imagePosition?: string;
  alt: string;
  categories: Exclude<VehicleCategory, 'All vehicles'>[];
}

export interface CategoryStripItem {
  id: string;
  label: string;
  filterCategory: VehicleCategory;
  icon: 'all' | 'suv' | 'electric' | 'executive' | 'compact' | 'luxury';
}

export interface AirportHub {
  id: string;
  name: string;
  shortCode: string;
  carsReady: number;
  description: string;
  selectLabel: string;
}

export const WHATSAPP_NUMBER = '212696113957';
export const SUPPORT_PHONE_DISPLAY = '+212 622 22 22 22';
export const GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyZ0JdYS5koHxM8tnLG7Zq5oBmPKupS66_iirqkoAx5Cr_IqPmFUbqy8GTuKQxzs4jk/exec';

export const CATEGORY_STRIP_ITEMS: CategoryStripItem[] = [
  { id: 'all', label: 'All fleet', filterCategory: 'All vehicles', icon: 'all' },
  { id: 'suv', label: 'SUV & 4×4', filterCategory: 'SUV & 4×4', icon: 'suv' },
  { id: 'electric', label: 'Electric', filterCategory: 'Electric', icon: 'electric' },
  { id: 'executive', label: 'Executive', filterCategory: 'Executive sedan', icon: 'executive' },
  { id: 'compact', label: 'Compact', filterCategory: 'Compact', icon: 'compact' },
  { id: 'luxury', label: 'Luxury', filterCategory: 'Luxury', icon: 'luxury' },
];

export const FILTER_TABS: VehicleCategory[] = [
  'All vehicles',
  'Electric',
  'Executive sedan',
  'SUV & 4×4',
  'Compact',
  'Luxury',
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'dacia-duster-extreme',
    name: 'Dacia Duster Extreme',
    pricePerDay: 450,
    fuel: 'Diesel',
    transmission: 'BVM',
    year: 2025,
    seats: 5,
    image: '/assets/aistudio/duster_7389cb2f.webp',
    imagePosition: 'object-center',
    alt: 'Dacia Duster Extreme grey SUV parked in front of modern architectural building',
    categories: ['SUV & 4×4'],
  },
  {
    id: 'renault-megane-etech',
    name: 'Renault Mégane E-Tech',
    pricePerDay: 620,
    fuel: 'Essence',
    transmission: 'BVA',
    year: 2025,
    seats: 5,
    image: '/assets/aistudio/rengo_7598ac23.webp',
    secondaryImage: '/assets/aistudio/mmeg_b2b58034.webp',
    imagePosition: 'object-center',
    alt: 'Silver Renault Mégane E-Tech driving along a scenic open highway',
    categories: ['Electric', 'Compact'],
  },
  {
    id: 'peugeot-508-gt',
    name: 'Peugeot 508 GT',
    pricePerDay: 740,
    fuel: 'Diesel',
    transmission: 'BVA',
    year: 2025,
    seats: 5,
    image: '/assets/peugeot_508_gt.webp',
    imagePosition: 'object-center',
    alt: 'Dark blue Peugeot 508 GT executive fastback parked along a residential street',
    categories: ['Executive sedan'],
  },
  {
    id: 'range-rover-evoque',
    name: 'Range Rover Evoque',
    pricePerDay: 1150,
    fuel: 'Diesel',
    transmission: 'BVA',
    year: 2025,
    seats: 6,
    image: '/assets/aistudio/rangee_49e2bb64.webp',
    imagePosition: 'object-center',
    alt: 'Gloss black Range Rover Evoque parked on a tree-lined countryside road',
    categories: ['SUV & 4×4', 'Luxury'],
  },
  {
    id: 'volkswagen-golf-8',
    name: 'Volkswagen Golf 8',
    pricePerDay: 520,
    fuel: 'Essence',
    transmission: 'BVM',
    year: 2025,
    seats: 5,
    image: '/assets/aistudio/glf8_7b94002e.webp',
    imagePosition: 'object-[50%_62%]',
    alt: 'Black Volkswagen Golf 8 overlooking mountain ridges at sunset',
    categories: ['Compact'],
  },
  {
    id: 'mercedes-benz-c220d',
    name: 'Mercedes-Benz C220d',
    pricePerDay: 950,
    fuel: 'Diesel',
    transmission: 'BVA',
    year: 2025,
    seats: 5,
    image: '/assets/aistudio/c2220_09da1764.webp',
    imagePosition: 'object-[50%_54%]',
    alt: 'Black Mercedes-Benz C220d AMG Line parked beside lush green trees',
    categories: ['Executive sedan', 'Luxury'],
  },
];

export const AIRPORT_HUBS: AirportHub[] = [
  {
    id: 'cmn',
    name: 'Casablanca CMN',
    shortCode: 'CMN',
    carsReady: 24,
    description: 'Mohammed V Terminal 1 Express Zone, Rows A–C. 3 min walk from arrivals.',
    selectLabel: 'Casablanca (Mohammed V Airport CMN)',
  },
  {
    id: 'rak',
    name: 'Marrakech Menara',
    shortCode: 'RAK',
    carsReady: 19,
    description: 'RAK Arrivals Forecourt, Express Bays 1–18.',
    selectLabel: 'Marrakech (Menara Airport RAK)',
  },
  {
    id: 'rba',
    name: 'Rabat–Salé RBA',
    shortCode: 'RBA',
    carsReady: 16,
    description: 'Main Terminal Parking P1, direct walkway from Gate B.',
    selectLabel: 'Rabat–Salé (Airport RBA)',
  },
  {
    id: 'fez',
    name: 'Fes Saïss FEZ',
    shortCode: 'FEZ',
    carsReady: 14,
    description: 'Terminal 2 Arrivals Forecourt, Priority Pickup Lane.',
    selectLabel: 'Fes (Saïss Airport FEZ)',
  },
];

export const BOOKING_HUB_OPTIONS: AirportHub[] = [
  {
    id: 'rifii-rent-car-agency',
    name: 'Rifii Rent Car Agency',
    shortCode: 'AGENCY',
    carsReady: 0,
    description: 'Direct pickup and return at the Rifii Rent Car Agency.',
    selectLabel: 'Rifii Rent Car Agency',
  },
  ...AIRPORT_HUBS,
  {
    id: 'tng',
    name: 'Tangier TNG',
    shortCode: 'TNG',
    carsReady: 12,
    description: 'Ibn Battuta Terminal 2, dedicated fast-charge bays.',
    selectLabel: 'Tangier (Ibn Battuta Airport TNG)',
  },
];

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToIsoDate(isoDate: string, daysToAdd: number): string {
  if (!isValidIsoDate(isoDate)) {
    return getTodayIsoDate();
  }
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + daysToAdd);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidIsoDate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}

export function formatMadPrice(amount: number): string {
  return amount.toLocaleString('en-US');
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  if (!isValidIsoDate(pickupDate) || !isValidIsoDate(returnDate)) return 1;
  const [sy, sm, sd] = pickupDate.split('-').map(Number);
  const [ey, em, ed] = returnDate.split('-').map(Number);
  const start = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  const diffMs = end.getTime() - start.getTime();
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 1;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

export function buildWhatsAppUrl(params: {
  vehicle: Vehicle;
  hubName: string;
  returnHubName?: string;
  pickupDate: string;
  returnDate: string;
  pickupTime?: string;
  returnTime?: string;
  deliveryAddress?: string;
  days: number;
  customerName?: string;
  phone?: string;
}): string {
  const total = params.vehicle.pricePerDay * params.days;
  const hasSeparateDetails = Boolean(
    params.returnHubName || params.pickupTime || params.returnTime
  );
  const lines = [
    `Hello Rifii Rent Car, I would like to reserve:`,
    `• Vehicle: ${params.vehicle.name} (${formatMadPrice(params.vehicle.pricePerDay)} MAD/d)`,
    `• Specs: ${params.vehicle.fuel} · Boite: ${params.vehicle.transmission} · Modèle: ${params.vehicle.year} · Places: ${params.vehicle.seats}`,
  ];

  if (hasSeparateDetails) {
    lines.push(
      `• Pickup: ${params.hubName} — ${formatDisplayDate(params.pickupDate)}${params.pickupTime ? ` at ${params.pickupTime}` : ''}`
    );
    lines.push(
      `• Return: ${params.returnHubName || params.hubName} — ${formatDisplayDate(params.returnDate)}${params.returnTime ? ` at ${params.returnTime}` : ''}`
    );
    lines.push(`• Duration: ${params.days} ${params.days === 1 ? 'day' : 'days'}`);
  } else {
    lines.push(`• Pickup Hub: ${params.hubName}`);
    lines.push(
      `• Dates: ${formatDisplayDate(params.pickupDate)} → ${formatDisplayDate(params.returnDate)} (${params.days} ${params.days === 1 ? 'day' : 'days'})`
    );
  }

  if (params.deliveryAddress?.trim()) {
    lines.push(`• Delivery Address: ${params.deliveryAddress.trim()}`);
  }

  lines.push(`• Estimated Total: ${formatMadPrice(total)} MAD (All-in, unlimited km)`);

  if (params.customerName?.trim()) {
    lines.push(`• Name: ${params.customerName.trim()}`);
  }
  if (params.phone?.trim()) {
    lines.push(`• Phone: ${params.phone.trim()}`);
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
