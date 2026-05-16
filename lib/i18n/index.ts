import type { BilingualText, Lang } from "@/types/wandera";

export function t(obj: BilingualText | string, lang: Lang): string {
  if (typeof obj === "string") return obj;
  return obj[lang] ?? obj.en;
}

export const COPY = {
  bookNow: { en: "Book now", id: "Pesan sekarang" },
  quickView: { en: "Quick view", id: "Lihat cepat" },
  startingFrom: { en: "from", id: "mulai" },
  perPerson: { en: "per person", id: "per orang" },
  reviews: { en: "reviews", id: "ulasan" },
  search: { en: "Search", id: "Cari" },
  whereTo: { en: "Where to?", id: "Tujuan?" },
  checkIn: { en: "Check-in", id: "Tanggal mulai" },
  checkOut: { en: "Check-out", id: "Tanggal akhir" },
  travelers: { en: "Travelers", id: "Wisatawan" },
  destinations: { en: "Destinations", id: "Destinasi" },
  experiences: { en: "Experiences", id: "Pengalaman" },
  journal: { en: "Journal", id: "Jurnal" },
  about: { en: "About", id: "Tentang" },
  signIn: { en: "Sign in", id: "Masuk" },
  startPlanning: { en: "Start planning", id: "Mulai rencana" },
  newsletter: { en: "Field notes, every Sunday", id: "Catatan lapangan, setiap Minggu" },
  newsletterSub: {
    en: "Quiet beaches before they trend, off-season pricing, and stories from our guides — once a week.",
    id: "Pantai sunyi sebelum viral, harga musim sepi, dan cerita dari pemandu kami — sekali seminggu.",
  },
  yourEmail: { en: "Your email", id: "Email Anda" },
  subscribe: { en: "Subscribe", id: "Berlangganan" },
} satisfies Record<string, BilingualText>;
