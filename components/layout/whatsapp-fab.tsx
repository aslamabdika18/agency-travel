"use client";

import { useState } from "react";
import { useApp } from "@/lib/context/app-context";

export function WhatsAppFAB() {
  const { lang } = useApp();
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-5 right-5 z-60 inline-flex h-13.5 cursor-pointer items-center gap-0 rounded-full border-none bg-ink text-white shadow-[0_18px_32px_-12px_rgba(10,22,40,0.5)] transition-all duration-350 ease-[cubic-bezier(.2,.7,.2,1)] md:bottom-7 md:right-7"
      style={{
        paddingLeft: hovered ? 22 : 14,
        paddingRight: hovered ? 22 : 14,
        gap: hovered ? 10 : 0,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-1 1.2c-.2.2-.4.3-.7.1-.3-.1-1.3-.5-2.5-1.6-1-1-1.6-2-1.8-2.4-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.8.4-.3.3-1.1 1.1-1.1 2.6 0 1.6 1.1 3 1.3 3.3.1.2 2.2 3.4 5.4 4.7.7.3 1.3.5 1.7.7.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.5-.4zM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.3 1.2 4.7L2 22l5.5-1.4c1.4.8 2.9 1.2 4.5 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
      </svg>
      <span
        className="font-body overflow-hidden whitespace-nowrap text-[13px] font-medium transition-[max-width] duration-350 ease-in-out"
        style={{ maxWidth: hovered ? 200 : 0 }}
      >
        {lang === "id" ? "Chat dengan concierge" : "Chat with concierge"}
      </span>
    </button>
  );
}
