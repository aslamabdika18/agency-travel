import type {
  Destination,
  FeaturedPackage,
  Review,
  Pillar,
  ItineraryDay,
  PastBooking,
} from "@/types/wandera";

export const destinations: Destination[] = [
  {
    id: "bali",
    name: { en: "Bali", id: "Bali" },
    country: "Indonesia",
    region: "Lesser Sunda Islands",
    duration: { en: "5 days · 4 nights", id: "5 hari · 4 malam" },
    days: 5,
    groupSize: "8–12",
    difficulty: { en: "Easy", id: "Mudah" },
    category: "Beach",
    rating: 4.9,
    reviews: 412,
    priceIDR: 4250000,
    priceUSD: 268,
    tag: "Best Seller",
    swatch: ["#0F3D2E", "#E8C77F", "#D9A85A"],
    keyLine: { en: "Volcanic temples & rice terraces", id: "Pura vulkanik & sawah berundak" },
    coords: [80, 62],
    blurb: {
      en: "Sunrise on Mount Batur, water temples in Tirta Empul, and the long quiet roads of the Sidemen valley.",
      id: "Matahari terbit di Gunung Batur, pura air di Tirta Empul, dan jalan sunyi lembah Sidemen.",
    },
  },
  {
    id: "raja-ampat",
    name: { en: "Raja Ampat", id: "Raja Ampat" },
    country: "Indonesia",
    region: "West Papua",
    duration: { en: "7 days · 6 nights", id: "7 hari · 6 malam" },
    days: 7,
    groupSize: "6–10",
    difficulty: { en: "Moderate", id: "Sedang" },
    category: "Beach",
    rating: 5.0,
    reviews: 184,
    priceIDR: 18900000,
    priceUSD: 1190,
    tag: "Limited Slots",
    swatch: ["#0B3556", "#2A86B0", "#9FD8D0"],
    keyLine: { en: "Karst archipelago, world's richest reef", id: "Kepulauan karst, terumbu karang terkaya" },
    coords: [88, 32],
    blurb: {
      en: "1,500 islands floating on bioluminescent seas. Manta rays at Mansuar, hidden lagoons at Wayag.",
      id: "1.500 pulau di laut bercahaya. Pari manta di Mansuar, laguna tersembunyi di Wayag.",
    },
  },
  {
    id: "komodo",
    name: { en: "Komodo Island", id: "Pulau Komodo" },
    country: "Indonesia",
    region: "East Nusa Tenggara",
    duration: { en: "4 days · 3 nights", id: "4 hari · 3 malam" },
    days: 4,
    groupSize: "10–14",
    difficulty: { en: "Moderate", id: "Sedang" },
    category: "Mountain",
    rating: 4.8,
    reviews: 298,
    priceIDR: 7800000,
    priceUSD: 491,
    tag: "Best Seller",
    swatch: ["#7A3B1F", "#E8C77F", "#C2855A"],
    keyLine: { en: "Pink beaches & ancient dragons", id: "Pantai merah muda & naga purba" },
    coords: [76, 64],
    blurb: {
      en: "Trek with rangers across savannah ridges, then anchor in Padar's three-bay panorama at dusk.",
      id: "Trekking dengan ranger melintas savana, lalu berlabuh di panorama tiga teluk Padar saat senja.",
    },
  },
  {
    id: "yogyakarta",
    name: { en: "Yogyakarta", id: "Yogyakarta" },
    country: "Indonesia",
    region: "Central Java",
    duration: { en: "4 days · 3 nights", id: "4 hari · 3 malam" },
    days: 4,
    groupSize: "8–16",
    difficulty: { en: "Easy", id: "Mudah" },
    category: "Cultural",
    rating: 4.7,
    reviews: 521,
    priceIDR: 2500000,
    priceUSD: 158,
    tag: "New",
    swatch: ["#3A2818", "#C9A368", "#8B6B3F"],
    keyLine: { en: "Borobudur sunrise, batik ateliers", id: "Matahari terbit Borobudur, sanggar batik" },
    coords: [60, 64],
    blurb: {
      en: "Stand on the upper terraces of Borobudur as fog lifts off Merapi. Then learn batik from a fourth-generation artisan.",
      id: "Berdiri di teras atas Borobudur saat kabut Merapi naik. Lalu belajar batik dari perajin generasi keempat.",
    },
  },
  {
    id: "labuan-bajo",
    name: { en: "Labuan Bajo", id: "Labuan Bajo" },
    country: "Indonesia",
    region: "Flores",
    duration: { en: "6 days · 5 nights", id: "6 hari · 5 malam" },
    days: 6,
    groupSize: "8–12",
    difficulty: { en: "Easy", id: "Mudah" },
    category: "Beach",
    rating: 4.9,
    reviews: 226,
    priceIDR: 11200000,
    priceUSD: 705,
    tag: null,
    swatch: ["#0F2E3D", "#7AB6C4", "#E8C77F"],
    keyLine: { en: "Phinisi liveaboard, hidden bays", id: "Kapal phinisi, teluk tersembunyi" },
    coords: [74, 65],
    blurb: {
      en: "Five nights on a teak phinisi, charting between Rinca, Kanawa, and the Mauan Islands.",
      id: "Lima malam di phinisi jati, menyusuri Rinca, Kanawa, dan Kepulauan Mauan.",
    },
  },
  {
    id: "lombok",
    name: { en: "Lombok", id: "Lombok" },
    country: "Indonesia",
    region: "West Nusa Tenggara",
    duration: { en: "5 days · 4 nights", id: "5 hari · 4 malam" },
    days: 5,
    groupSize: "6–12",
    difficulty: { en: "Challenging", id: "Menantang" },
    category: "Mountain",
    rating: 4.8,
    reviews: 312,
    priceIDR: 5400000,
    priceUSD: 340,
    tag: null,
    swatch: ["#1F2D3D", "#9FB6C4", "#D9A85A"],
    keyLine: { en: "Rinjani crater & Sasak villages", id: "Kawah Rinjani & desa Sasak" },
    coords: [72, 64],
    blurb: {
      en: "Two-night summit climb of Rinjani for the crater-lake sunrise, then cool off in waterfalls at Tetebatu.",
      id: "Dua malam mendaki Rinjani untuk matahari terbit kawah, lalu menyegarkan diri di air terjun Tetebatu.",
    },
  },
];

export const featuredPackages: FeaturedPackage[] = [
  {
    id: "pkg-archipelago",
    title: { en: "Archipelago Sailing", id: "Pelayaran Nusantara" },
    sub: { en: "Komodo · Padar · Rinca", id: "Komodo · Padar · Rinca" },
    nights: 6,
    priceIDR: 14500000,
    priceUSD: 913,
    tag: "Best Seller",
    swatch: ["#0B3556", "#2A86B0", "#E8C77F"],
  },
  {
    id: "pkg-volcano",
    title: { en: "Volcano Sunrise Trek", id: "Trek Matahari Terbit Vulkanik" },
    sub: { en: "Bromo · Ijen · Rinjani", id: "Bromo · Ijen · Rinjani" },
    nights: 8,
    priceIDR: 9800000,
    priceUSD: 617,
    tag: "Limited Slots",
    swatch: ["#3A2818", "#C2855A", "#E8C77F"],
  },
  {
    id: "pkg-heritage",
    title: { en: "Java Heritage Loop", id: "Lingkar Pusaka Jawa" },
    sub: { en: "Yogya · Solo · Magelang", id: "Yogya · Solo · Magelang" },
    nights: 5,
    priceIDR: 4900000,
    priceUSD: 309,
    tag: "New",
    swatch: ["#1F2D3D", "#7AB6C4", "#D9A85A"],
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Amara Putri",
    handle: "@amara.travels",
    location: "Jakarta",
    avatar: "AP",
    rating: 5,
    trip: "Raja Ampat · 7 days",
    text: {
      en: "The phinisi at sunset, the manta dive at Mansuar, the way Wandera sweated every detail — this trip rewrote what I thought a holiday could be.",
      id: "Phinisi saat senja, menyelam manta di Mansuar, dan Wandera mempersiapkan setiap detail — perjalanan ini mengubah arti liburan bagi saya.",
    },
  },
  {
    id: 2,
    name: "Daniel Wirawan",
    handle: "@dnl.outside",
    location: "Singapore",
    avatar: "DW",
    rating: 5,
    trip: "Rinjani Summit · 5 days",
    text: {
      en: "I came for the crater lake. I left with a guide I'll text for years. Wandera's local network is the real luxury here.",
      id: "Saya datang untuk danau kawah. Saya pulang dengan pemandu yang akan saya hubungi bertahun-tahun. Jaringan lokal Wandera adalah kemewahan sebenarnya.",
    },
  },
  {
    id: 3,
    name: "Sophia Chen",
    handle: "@sophchen",
    location: "Hong Kong",
    avatar: "SC",
    rating: 5,
    trip: "Bali Sidemen · 5 days",
    text: {
      en: "We stayed in a villa surrounded by rice paddies and woke to gamelan drifting up the valley. Felt less like a trip and more like being let in on a secret.",
      id: "Kami menginap di vila dikelilingi sawah dan terbangun mendengar gamelan dari lembah. Bukan sekadar perjalanan, melainkan rahasia yang dibagi.",
    },
  },
];

export const pillars: Pillar[] = [
  {
    title: { en: "Hand-built itineraries", id: "Itinerari rancangan tangan" },
    body: {
      en: "Every day is shaped by guides who live on the ground — never a recycled template.",
      id: "Setiap hari dirancang oleh pemandu yang tinggal di lokasi — bukan template daur ulang.",
    },
  },
  {
    title: { en: "Small groups, deep access", id: "Grup kecil, akses mendalam" },
    body: {
      en: "Capped at 14 travelers. Doors open that don't open for buses.",
      id: "Maksimum 14 wisatawan. Pintu terbuka yang tidak terbuka untuk bus.",
    },
  },
  {
    title: { en: "Carbon-considered travel", id: "Perjalanan rendah karbon" },
    body: {
      en: "Land-first routing, locally-sourced food, every booking offset 120%.",
      id: "Rute darat lebih dulu, makanan lokal, setiap pemesanan diimbangi 120%.",
    },
  },
  {
    title: { en: "On-call 24/7, always human", id: "Siaga 24/7, selalu manusia" },
    body: {
      en: "One number, one person, no scripts. Reach us in Bahasa or English any hour.",
      id: "Satu nomor, satu orang, tanpa skrip. Hubungi kami dalam Bahasa atau Inggris kapan saja.",
    },
  },
];

export const sampleItinerary: ItineraryDay[] = [
  {
    day: 1,
    title: { en: "Sorong → Waisai", id: "Sorong → Waisai" },
    summary: {
      en: "Morning ferry across the Dampier Strait. Welcome dinner on the deck of our phinisi, M/V Layar.",
      id: "Feri pagi menyeberangi Selat Dampier. Makan malam selamat datang di dek phinisi M/V Layar.",
    },
  },
  {
    day: 2,
    title: { en: "Mansuar Manta Point", id: "Mansuar Titik Manta" },
    summary: {
      en: "Two morning dives at Manta Sandy. Afternoon kayak to Friwen Wall. Sunset on Friwenbonda.",
      id: "Dua kali menyelam pagi di Manta Sandy. Sore berkayak ke Friwen Wall. Senja di Friwenbonda.",
    },
  },
  {
    day: 3,
    title: { en: "Wayag Lookout", id: "Pemandangan Wayag" },
    summary: {
      en: "Pre-dawn climb up Pindito for the iconic karst pinnacles. Snorkel in the lagoon below.",
      id: "Pendakian sebelum fajar ke Pindito untuk puncak karst ikonik. Snorkel di laguna bawah.",
    },
  },
  {
    day: 4,
    title: { en: "Piaynemo & Hidden Bay", id: "Piaynemo & Teluk Tersembunyi" },
    summary: {
      en: "Drone-altitude views from Piaynemo's tower. Long lunch on a sandbar that vanishes by 2pm.",
      id: "Pemandangan setinggi drone dari menara Piaynemo. Makan siang panjang di gosong yang hilang pukul dua.",
    },
  },
  {
    day: 5,
    title: { en: "Arborek Village", id: "Desa Arborek" },
    summary: {
      en: "A morning weaving lesson with the women's collective. Free dive coaching with our guide Yan.",
      id: "Pagi belajar menganyam bersama kolektif perempuan. Coaching menyelam bebas dengan pemandu kami, Yan.",
    },
  },
  {
    day: 6,
    title: { en: "Misool Marine Reserve", id: "Cagar Laut Misool" },
    summary: {
      en: "Three dives across Boo Windows, Magic Mountain, and Yilliet Kecil. Goodbye dinner ashore.",
      id: "Tiga selam di Boo Windows, Magic Mountain, dan Yilliet Kecil. Makan malam perpisahan di darat.",
    },
  },
  {
    day: 7,
    title: { en: "Return to Sorong", id: "Kembali ke Sorong" },
    summary: {
      en: "Slow morning on deck, late ferry back. Wandera concierge handles onward connections.",
      id: "Pagi santai di dek, feri sore kembali. Concierge Wandera menangani sambungan lanjutan.",
    },
  },
];

export const sampleIncludes: Record<string, string[]> = {
  en: [
    "Six nights aboard M/V Layar (private ensuite cabin)",
    "All meals, soft drinks, fresh coconut water",
    "12 guided dives + unlimited snorkeling",
    "Marine park & village fees",
    "Sorong airport transfers, both directions",
    "English/Bahasa cruise director on board",
  ],
  id: [
    "Enam malam di M/V Layar (kabin pribadi dengan kamar mandi)",
    "Seluruh hidangan, minuman ringan, air kelapa segar",
    "12 selam terpandu + snorkel tanpa batas",
    "Biaya taman laut & desa",
    "Antar-jemput bandara Sorong, dua arah",
    "Direktur pelayaran berbahasa Inggris/Indonesia",
  ],
};

export const sampleExcludes: Record<string, string[]> = {
  en: [
    "International flights to Sorong",
    "Travel insurance (we recommend World Nomads)",
    "Alcoholic beverages (cash bar on board)",
    "Crew gratuities (suggested 8% of trip cost)",
  ],
  id: [
    "Penerbangan internasional ke Sorong",
    "Asuransi perjalanan (kami sarankan World Nomads)",
    "Minuman beralkohol (bar tunai di kapal)",
    "Tip kru (disarankan 8% dari biaya perjalanan)",
  ],
};

export const pastBookings: PastBooking[] = [
  { id: "WND-2401", trip: { en: "Bali Sidemen Retreat", id: "Sidemen Bali" }, date: "Mar 2026", status: "Completed", total: 8500000 },
  { id: "WND-2389", trip: { en: "Yogyakarta Heritage Loop", id: "Lingkar Pusaka Yogya" }, date: "Nov 2025", status: "Completed", total: 4900000 },
  { id: "WND-2342", trip: { en: "Lombok Surf Camp", id: "Surf Camp Lombok" }, date: "Aug 2025", status: "Completed", total: 5400000 },
  { id: "WND-2298", trip: { en: "Bromo Ijen Volcano Trek", id: "Trek Vulkanik Bromo Ijen" }, date: "Jun 2025", status: "Completed", total: 6200000 },
];
