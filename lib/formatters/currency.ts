import type { Currency } from "@/types/wandera";

export const fmtIDR = (n: number) => "Rp " + n.toLocaleString("id-ID");
export const fmtUSD = (n: number) => "$" + n.toLocaleString("en-US");
export const fmtPrice = (idr: number, usd: number, currency: Currency) =>
  currency === "USD" ? fmtUSD(usd) : fmtIDR(idr);
