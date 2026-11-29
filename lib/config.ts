export const APP_NAME = "ZenjiGO";
export const ORG_PHONE = "+255 676 891 227";
export const ORG_PHONE_TEL = "+255676891227";
export const ORG_EMAIL = "support@zenjigo.online";
export const ORG_INSTAGRAM = "https://instagram.com/zenjigo";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, "") ||
  "https://api.zenjigo.online/api/v1";

export const MAP_CENTER = { lat: -6.1659, lng: 39.2026 };

export const RIDE_TYPES = [
  {
    id: "boda",
    name: "Boda",
    sw: "Pikipiki",
    from: 1500,
    blurb: "Fastest through traffic and narrow streets. For one rider in a hurry.",
    image: "/images/boda.webp",
    cutout: "/images/boda-cutout.webp",
    wait: "3 min away",
    sample: 4500,
  },
  {
    id: "bajaji",
    name: "Bajaji",
    sw: "Three-wheeler",
    from: 2500,
    blurb: "Shaded seats for two or three, shopping, and short family trips.",
    image: "/images/bajaji.webp",
    cutout: "/images/bajaji-cutout.webp",
    wait: "5 min away",
    sample: 7800,
  },
  {
    id: "taxi",
    name: "Taxi",
    sw: "Teksi",
    from: 5000,
    blurb: "A closed car for the airport, a group, or a longer run across the island.",
    image: "/images/taxi.webp",
    cutout: "/images/taxi-cutout.webp",
    wait: "7 min away",
    sample: 15000,
  },
] as const;

export const PAYMENTS = [
  { id: "cash", name: "Cash" },
  { id: "momo", name: "Mobile money" },
  { id: "bank", name: "Bank card" },
  { id: "wallet", name: "ZenjiGO wallet" },
] as const;

export const MOBILE_PROVIDERS = [
  { id: "mpesa", name: "M-Pesa", code: "MPESA" },
  { id: "tigo", name: "Mix by Yas", code: "TIGO" },
  { id: "airtel", name: "Airtel Money", code: "AIRTEL" },
  { id: "halopesa", name: "HaloPesa", code: "HALO" },
] as const;

export const COUNTRIES = [
  { name: "Tanzania", code: "+255" },
  { name: "Kenya", code: "+254" },
  { name: "Uganda", code: "+256" },
  { name: "Rwanda", code: "+250" },
  { name: "Burundi", code: "+257" },
  { name: "Mozambique", code: "+258" },
  { name: "Malawi", code: "+265" },
  { name: "Zambia", code: "+260" },
  { name: "South Africa", code: "+27" },
  { name: "Nigeria", code: "+234" },
  { name: "Ghana", code: "+233" },
  { name: "United Kingdom", code: "+44" },
  { name: "United States", code: "+1" },
  { name: "India", code: "+91" },
  { name: "UAE", code: "+971" },
  { name: "Germany", code: "+49" },
  { name: "France", code: "+33" },
  { name: "China", code: "+86" },
  { name: "Australia", code: "+61" },
] as const;
