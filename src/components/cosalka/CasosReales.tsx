"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Star } from "lucide-react";
import { useRef, useState } from "react";
import { CASOS, type CasoReal } from "@/lib/cosalka/content";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GlowTitle } from "./GlowTitle";
import { fade } from "./SectionHead";
import { DnaScramble, ScanReveal, TiltCard } from "./motion-kit";

/**
 * CasosReales — before/after testimonial cards built from the client's own
 * photos (with signed consent; minors appear without their real name).
 * Gold header strip, two photos side by side, quote, name and condition —
 * no brand logo per card. Swipeable carousel on phones, grid on desktop;
 * any photo opens full-size in a lightbox.
 */
export function CasosReales({ id = "casos" }: { id?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<{ caso: CasoReal; i: number } | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: "smooth" });
  };

  return (
    <section id={id} className="relative w-full scroll-mt-28 py-[9svh]" aria-label="Casos reales">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <motion.p
          {...fade}
          transition={{ duration: 0.8 }}
          className="relative z-10 font-mono text-[9px] uppercase tracking-[0.36em] text-black/45"
        >
          <DnaScramble text="Casos reales · fotos sin filtros" />
        </motion.p>
        <div className="mt-6 flex items-end justify-between gap-6">
          <GlowTitle
            as="h2"
            delay={0.06}
            charClassName=""
            className="relative z-10 text-[clamp(2.1rem,4.6vw,4.3rem)] font-medium leading-[1.03] tracking-[-0.04em] text-ink"
            lines={[[{ t: "Antes y " }, { t: "después.", c: "gold-text glow-gold" }]]}
          />
          <div className="pointer-events-auto relative z-30 hidden gap-2 md:flex lg:hidden">
            <ArrowBtn dir={-1} onClick={() => scrollBy(-1)} />
            <ArrowBtn dir={1} onClick={() => scrollBy(1)} />
          </div>
        </div>
      </div>

      {/* carousel on phones/tablets, grid on desktop */}
      <div
        ref={track}
        className="pointer-events-auto relative z-30 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-6 [scrollbar-width:none] sm:scroll-px-10 sm:px-10 lg:mx-auto lg:grid lg:max-w-[1240px] lg:grid-cols-3 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        data-testid="casos-track"
      >
        {CASOS.map((c, i) => (
          <TiltCard key={c.id} max={5} className="w-[84vw] max-w-[380px] shrink-0 snap-start rounded-[26px] lg:w-auto lg:max-w-none">
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}
            className="flex h-full flex-col overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_22px_60px_rgba(13,13,13,0.08)] transition-shadow duration-500 hover:shadow-[0_30px_80px_rgba(157,124,38,0.22)]"
          >
            {/* gold header strip */}
            <div className="flex items-center justify-between bg-gradient-to-r from-gold-deep via-gold to-gold-soft px-5 py-3">
              <span className="flex items-center gap-0.5" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={12} className="fill-white text-white" />
                ))}
              </span>
              <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.22em] text-white">
                Caso real
              </span>
            </div>

            {/* photos */}
            <div className={`relative grid gap-1 rounded-[20px] bg-white p-1 ${c.photos.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              <ScanReveal delay={0.25 + (i % 3) * 0.12} />
              {c.photos.map((p, pi) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setZoom({ caso: c, i: pi })}
                  className="group relative cursor-zoom-in overflow-hidden rounded-[18px] bg-black/5 outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  style={{ aspectRatio: c.photos.length > 1 ? "1 / 1" : c.aspect }}
                  aria-label={`Ampliar foto: ${p.alt}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {p.label && (
                    <span
                      className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.2em] shadow-sm ${
                        p.label === "Antes" ? "bg-white/90 text-ink" : "bg-gold text-graphite"
                      }`}
                    >
                      {p.label}
                    </span>
                  )}
                  <Expand
                    size={14}
                    className="absolute bottom-2.5 right-2.5 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-5">
              {c.quote ? (
                <blockquote className="text-[13.5px] leading-relaxed text-black/75">“{c.quote}”</blockquote>
              ) : (
                <span />
              )}
              <figcaption className="mt-5 border-t border-black/[0.07] pt-4">
                <span className="block text-[12px] font-semibold tracking-wide text-ink">{c.name}</span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-gold-deep">
                  {c.condition}
                </span>
              </figcaption>
            </div>
          </motion.figure>
          </TiltCard>
        ))}
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <div className="pointer-events-auto relative z-30 mt-2 flex justify-center gap-2 md:hidden">
          <ArrowBtn dir={-1} onClick={() => scrollBy(-1)} />
          <ArrowBtn dir={1} onClick={() => scrollBy(1)} />
        </div>
        <p className="relative z-10 mt-6 text-[10px] leading-relaxed tracking-wide text-black/40">
          Fotos reales compartidas por pacientes con su consentimiento por escrito; en menores de edad se
          omite el nombre. Los resultados pueden variar de una persona a otra.
        </p>
      </div>

      {/* lightbox */}
      <Dialog open={!!zoom} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-w-[min(92vw,900px)] border-none bg-transparent p-0 shadow-none sm:max-w-[min(92vw,900px)]">
          {zoom && (
            <figure className="overflow-hidden rounded-3xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={zoom.caso.photos[zoom.i].src}
                alt={zoom.caso.photos[zoom.i].alt}
                className="max-h-[78vh] w-full bg-black object-contain"
              />
              <figcaption className="flex items-center justify-between gap-4 px-6 py-4">
                <span>
                  <DialogTitle className="text-[13px] font-semibold text-ink">
                    {zoom.caso.name}
                    {zoom.caso.photos[zoom.i].label ? ` · ${zoom.caso.photos[zoom.i].label}` : ""}
                  </DialogTitle>
                  <DialogDescription className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-gold-deep">
                    {zoom.caso.condition}
                  </DialogDescription>
                </span>
                {zoom.caso.photos.length > 1 && (
                  <span className="flex gap-2">
                    {zoom.caso.photos.map((p, pi) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setZoom({ caso: zoom.caso, i: pi })}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                          pi === zoom.i ? "bg-gold text-graphite" : "border border-black/15 text-black/60 hover:border-gold"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </span>
                )}
              </figcaption>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ArrowBtn({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  const Icon = dir === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Siguiente caso" : "Caso anterior"}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-black/12 bg-white/85 text-ink backdrop-blur-md transition-colors hover:border-gold hover:text-gold-deep"
    >
      <Icon size={17} />
    </button>
  );
}
