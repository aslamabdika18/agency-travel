import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import { LandingPage } from "@/features/landing/landing-page";

export default function HomePage() {
  return (
    <>
      <Navbar transparent />
      <LandingPage />
      <WhatsAppFAB />
    </>
  );
}
