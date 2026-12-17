"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { WHATSAPP } from "@/lib/cosalka/content";

function WhatsAppGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path d="M16.04 3C8.87 3 3.04 8.82 3.04 15.99c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a12.93 12.93 0 0 0 6.36 1.66h.01C23.2 28.91 29 23.08 29 15.92 29 12.46 27.66 9.2 25.2 6.76A12.85 12.85 0 0 0 16.04 3Zm0 23.7h-.01a10.7 10.7 0 0 1-5.47-1.5l-.39-.23-3.97 1.04 1.06-3.87-.26-.4a10.7 10.7 0 0 1-1.64-5.75c0-5.93 4.82-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.67 10.67 0 0 1 3.14 7.6c0 5.93-4.83 10.71-10.82 10.71Zm5.9-8.04c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.8-2.22-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.22 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.91-.78 2.18-1.54.27-.75.27-1.4.19-1.54-.08-.13-.29-.21-.62-.37Z" />
    </svg>
  );
}

/** Floating WhatsApp button, bottom-right on every page. Hidden until a number is configured. */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (!WHATSAPP.number) return null;

  const href = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;
  // On the landing page a sticky buy bar sits at the bottom on mobile: lift the button above it.
  const lift = pathname === "/" ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6";

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`group fixed right-5 z-[58] flex items-center sm:right-6 ${lift}`}
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white/95 px-4 py-2 text-[12px] font-medium text-ink opacity-0 shadow-[0_10px_30px_-12px_rgba(13,13,13,0.45)] backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        ¿Dudas? Escríbenos
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.75)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
        <WhatsAppGlyph size={30} />
      </span>
    </motion.a>
  );
}
