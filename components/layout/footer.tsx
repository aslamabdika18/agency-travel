import { LogoLockup } from "@/components/shared/logo";
import { t } from "@/lib/i18n";
import type { Lang, BilingualText } from "@/types/wandera";

interface FooterProps {
  lang: Lang;
}

interface FooterColumn {
  title: BilingualText;
  links: (string | BilingualText)[];
}

export function Footer({ lang }: FooterProps) {
  const cols: FooterColumn[] = [
    {
      title: { en: "Explore", id: "Jelajahi" },
      links: ["Bali", "Raja Ampat", "Komodo", "Yogyakarta", "Lombok", "Labuan Bajo"],
    },
    {
      title: { en: "Journeys", id: "Perjalanan" },
      links: [
        { en: "Sailing", id: "Pelayaran" },
        { en: "Trekking", id: "Trekking" },
        { en: "Heritage", id: "Pusaka" },
        { en: "Diving", id: "Menyelam" },
        { en: "Wellness", id: "Wellness" },
      ],
    },
    {
      title: { en: "Company", id: "Perusahaan" },
      links: [
        { en: "Our story", id: "Cerita kami" },
        { en: "Guides", id: "Pemandu" },
        { en: "Press", id: "Pers" },
        { en: "Careers", id: "Karier" },
      ],
    },
    {
      title: { en: "Help", id: "Bantuan" },
      links: [
        { en: "Contact", id: "Kontak" },
        { en: "FAQ", id: "FAQ" },
        { en: "Booking policy", id: "Kebijakan pemesanan" },
        { en: "Travel insurance", id: "Asuransi" },
      ],
    },
  ];

  return (
    <footer className="bg-ink text-white px-4 pb-9 pt-14 md:px-10 md:pt-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr] md:gap-20">
          {/* Brand column */}
          <div>
            <LogoLockup size={32} type={16} color="var(--wandera-bg)" />
            <p className="font-display mt-6 max-w-[360px] text-[22px] italic leading-[1.35] text-white/88">
              {lang === "id"
                ? "Perjalanan Anda, kisah kami — sejak 2017, dari Sabang sampai Merauke."
                : "Your journey, our story — handcrafting Indonesian travel since 2017."}
            </p>
            <div className="font-mono mt-7 text-[10px] uppercase tracking-[0.16em] text-white/55">
              {lang === "id" ? "Kantor pusat" : "Headquarters"}
            </div>
            <div className="mt-1.5 text-[13px] leading-[1.6] text-white/85">
              Jl. Sunset Road 88, Seminyak
              <br />
              Bali 80361, Indonesia
              <br />
              +62 361 8466 188
            </div>
          </div>

          {/* Link columns — 2 cols on mobile, 4 on lg */}
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {cols.map((col) => (
              <div key={t(col.title, lang)}>
                <div className="font-mono mb-[18px] text-[10px] uppercase tracking-[0.16em] text-white/55">
                  {t(col.title, lang)}
                </div>
                <ul className="flex list-none flex-col gap-[10px] p-0 m-0">
                  {col.links.map((l, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-[13px] text-white/85 no-underline transition-colors hover:text-white"
                      >
                        {typeof l === "string" ? l : t(l, lang)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
            © 2026 Wandera Travel · PT Wandera Nusa Lestari
          </div>
          <div className="flex gap-[14px]">
            {["instagram", "youtube", "tiktok"].map((s) => (
              <a
                key={s}
                href="#"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65 no-underline transition-colors hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
