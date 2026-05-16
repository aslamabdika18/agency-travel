import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import type { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <WhatsAppFAB />
    </>
  );
}
