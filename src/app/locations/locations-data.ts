// Store locations for the Locations index + detail pages.

export type DayHours = { open: string; close: string } | null; // 24h "HH:MM"

export type Location = {
  slug: string;
  name: string; // short label, e.g. "Downtown LA"
  street: string;
  city: string;
  state: string; // 2-letter, e.g. "CA"
  zip: string;
  phone: string;
  parking: string;
  catering: string;
  images: string[]; // storefront gallery
  services: {
    pickup: boolean;
    delivery: boolean;
    /** When set, delivery is temporarily unavailable and this note explains it. */
    deliveryNote?: string;
  };
  /** Forces the store closed regardless of hours (with the given reason). */
  closedNote?: string;
  /** Sunday → Saturday (index 0–6). */
  hours: DayHours[];
};

const WEEK: DayHours[] = [
  { open: "11:00", close: "20:00" }, // Sun
  { open: "10:30", close: "21:00" }, // Mon
  { open: "10:30", close: "21:00" }, // Tue
  { open: "10:30", close: "21:00" }, // Wed
  { open: "10:30", close: "21:00" }, // Thu
  { open: "10:30", close: "22:00" }, // Fri
  { open: "10:30", close: "22:00" }, // Sat
];

const CATERING = "Catering available all day with deliveries as early as 10 AM.";

export const locations: Location[] = [
  {
    slug: "downtown-la",
    name: "Downtown LA",
    street: "618 S Spring St",
    city: "Los Angeles",
    state: "CA",
    zip: "90014",
    phone: "(213) 555-0142",
    parking: "Validated parking is available at the Spring Arcade lot.",
    catering: CATERING,
    images: [
      "/images/hero-bg.jpg",
      "/images/catering-bg.png",
      "/images/community.png",
    ],
    services: { pickup: true, delivery: true },
    hours: WEEK,
  },
  {
    slug: "santa-monica",
    name: "Santa Monica",
    street: "1234 3rd Street Promenade",
    city: "Santa Monica",
    state: "CA",
    zip: "90401",
    phone: "(310) 555-0198",
    parking: "Public parking structures 4 & 5 are one block away.",
    catering: CATERING,
    images: [
      "/images/catering-bg.png",
      "/images/lifestyle-sharing.png",
      "/images/hero-bg.jpg",
    ],
    services: {
      pickup: true,
      delivery: true,
      deliveryNote: "Delivery is temporarily unavailable at this location.",
    },
    hours: WEEK,
  },
  {
    slug: "pasadena",
    name: "Pasadena",
    street: "45 E Colorado Blvd",
    city: "Pasadena",
    state: "CA",
    zip: "91105",
    phone: "(626) 555-0176",
    parking: "Validated parking at the Colorado & Marengo garage.",
    catering: CATERING,
    images: [
      "/images/community.png",
      "/images/news-donation.png",
      "/images/catering-bg.png",
    ],
    services: { pickup: true, delivery: true },
    closedNote: "Temporarily closed for renovations.",
    hours: WEEK,
  },
  {
    slug: "long-beach",
    name: "Long Beach",
    street: "300 Pine Ave",
    city: "Long Beach",
    state: "CA",
    zip: "90802",
    phone: "(562) 555-0121",
    parking: "Street parking and the Pine Ave lot are available.",
    catering: CATERING,
    images: [
      "/images/lifestyle-sharing.png",
      "/images/hero-bg.jpg",
      "/images/community.png",
    ],
    services: { pickup: true, delivery: false },
    hours: WEEK,
  },
];

export const getLocation = (slug: string) =>
  locations.find((l) => l.slug === slug);

export const STATE_NAMES: Record<string, string> = { CA: "California" };

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
export const DAY_ABBR = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Minutes since midnight for a "HH:MM" 24h string. */
export const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** "HH:MM" 24h → "10:30 AM". */
export const to12h = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
};
