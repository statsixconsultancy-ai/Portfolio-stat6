"use client";
import { useEffect, useState } from "react";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

const base = "Hi STAT6, I would like to discuss a project.";

export function WhatsAppCta() {
  const [msg, setMsg] = useState(base);
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && s.length < 60) setMsg(`Hi STAT6, I would like to discuss ${s} for my business.`);
  }, []);
  return (
    <div className="border border-line bg-white p-8 md:p-12">
      <p className="eyebrow text-ember">Fastest way to reach us</p>
      <h2 className="display-md mt-4">Message us on WhatsApp.</h2>
      <p className="mt-5 max-w-lg leading-relaxed text-paper/70">
        Tell us about your business, your goals and what you want to build. We reply on WhatsApp, and we can move to a call or email whenever you prefer.
      </p>
      <a
        href={whatsappLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary mt-8 !whitespace-normal"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.47 15.04L2 22l5.1-1.34A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.89-.12-.43-.14-.99-.32-1.7-.63-3-1.3-4.96-4.33-5.1-4.53-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.31 2.39 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
        </svg>
        Chat on WhatsApp
        <span className="arrow" aria-hidden="true">→</span>
      </a>
      <p className="mt-6 text-sm text-paper/60">
        Or message {" "}
        <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="ulink font-semibold text-paper hover:text-ember">
          {WHATSAPP_DISPLAY}
        </a>
        . By messaging us you agree to our{" "}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
