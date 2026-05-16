import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import type { ReactNode } from "react";

export default function BookingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <WhatsAppFAB />
    </>
  );
}
