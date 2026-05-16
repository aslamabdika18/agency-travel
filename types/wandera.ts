export type Lang = "en" | "id";
export type Currency = "IDR" | "USD";

export interface BilingualText {
  en: string;
  id: string;
}

export interface Destination {
  id: string;
  name: BilingualText;
  country: string;
  region: string;
  duration: BilingualText;
  days: number;
  groupSize: string;
  difficulty: BilingualText;
  category: string;
  rating: number;
  reviews: number;
  priceIDR: number;
  priceUSD: number;
  tag: string | null;
  swatch: [string, string, string];
  keyLine: BilingualText;
  coords: [number, number];
  blurb: BilingualText;
}

export interface FeaturedPackage {
  id: string;
  title: BilingualText;
  sub: BilingualText;
  nights: number;
  priceIDR: number;
  priceUSD: number;
  tag: string | null;
  swatch: [string, string, string];
}

export interface Review {
  id: number;
  name: string;
  handle: string;
  location: string;
  avatar: string;
  rating: number;
  trip: string;
  text: BilingualText;
}

export interface Pillar {
  title: BilingualText;
  body: BilingualText;
}

export interface ItineraryDay {
  day: number;
  title: BilingualText;
  summary: BilingualText;
}

export interface PastBooking {
  id: string;
  trip: BilingualText;
  date: string;
  status: string;
  total: number;
}

export interface AppState {
  lang: Lang;
  currency: Currency;
  wishlist: string[];
  setLang: (lang: Lang) => void;
  setCurrency: (currency: Currency) => void;
  toggleWishlist: (id: string) => void;
}
