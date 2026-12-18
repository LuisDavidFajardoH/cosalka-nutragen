"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Dna } from "lucide-react";
import { useState } from "react";
import { HISTORIA } from "@/lib/cosalka/content";
import { GlowTitle } from "./GlowTitle";
import { fade } from "./SectionHead";

/**
 * Historia — the founding family's story, told in the founder's own words
 * right after the hero. The first paragraphs are always visible; the rest
 * unfolds on demand so the page keeps its selling rhythm.
 */
export function Historia({ id = "historia", open: openByDefault = false }: { id?: string; open?: boolean }) {
  const [open, setOpen] = useState(openByDefault);
  const lead = HISTORIA.paragraphs.slice(0, 3);
  const rest = HISTORIA.paragraphs.slice(3);

  return (
    <section id={id} className="relative w-full scroll-mt-28 px-5 py-[9svh] sm:px-10" aria-label="Nuestra historia">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* ── left: title + numbers ─────────────────────────────── */}
        <div className="relative z-10">
          <motion.p
            {...fade}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.36em] text-black/45"
          >
            <Dna size={13} className="text-gold-deep" />
            {HISTORIA.kicker}
          </motion.p>

          <GlowTitle
            as="h2"
            delay={0.06}
            charClassName=""
            className="mt-6 text-[clamp(2.1rem,4.4vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.04em] text-ink"
            lines={[
              [{ t: "Un legado de " }],
              [{ t: "12 años", c: "gold-text glow-gold" }, { t: " de" }],
              [{ t: "investigación." }],
            ]}
          />

          <motion.ul
            {...fade}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {HISTORIA.stats.map((s) => (
              <li
                key={s.label}
                className="rounded-2xl border border-black/[0.08] bg-white/75 px-3 py-4 backdrop-blur-md sm:px-4"
              >
                <span className="block text-[1.9rem] font-semibold leading-none tracking-[-0.04em] text-gold-deep">
                  {s.value}
                </span>
                <span className="mt-2 block text-[8.5px] uppercase leading-snug tracking-[0.08em] text-black/55 sm:text-[9px] sm:tracking-[0.18em]">
                  {s.label}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ── right: the founder's words ──────────────────────────── */}
        <motion.article
          {...fade}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="pointer-events-auto relative z-30 rounded-[28px] border border-black/[0.08] bg-white/80 p-7 shadow-[0_24px_70px_rgba(13,13,13,0.08)] backdrop-blur-xl sm:p-10"
        >
          <p className="text-[15px] font-medium leading-relaxed tracking-[-0.005em] text-ink sm:text-[16px]">
            {HISTORIA.intro}
          </p>

          <div className="mt-5 space-y-4 text-[13.5px] leading-[1.75] text-black/70 sm:text-[14px]">
            {lead.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="rest"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4 overflow-hidden"
                  id={`${id}-resto`}
                >
                  {rest.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <p className="pt-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                    {HISTORIA.signature}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`${id}-resto`}
            className="group mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/45 bg-white px-6 py-3 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-ink outline-none transition-all duration-300 hover:border-gold hover:text-gold-deep focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {open ? "Mostrar menos" : "Conocer la historia completa"}
            <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>

          <p className="mt-6 border-t border-black/[0.07] pt-4 text-[10px] leading-relaxed tracking-wide text-black/40">
            {HISTORIA.disclaimer}
          </p>
        </motion.article>
      </div>
    </section>
  );
}
