"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, FlaskConical, type LucideIcon } from "lucide-react";
import { GlowTitle } from "@/components/cosalka/GlowTitle";

/** Clips shown in the lab slide, played one after the other in a loop. */
const LAB_CLIPS = [
  { src: "/videos/tienda-lab-1.mp4", poster: "/videos/posters/tienda-lab-1.jpg" },
  { src: "/videos/tienda-lab-2.mp4", poster: "/videos/posters/tienda-lab-2.jpg" },
];

const LAB_CHIPS = [
  { k: "Paso 1", v: "Treatment · anti-picor", pos: "left-[-14%] top-[16%]" },
  { k: "Paso 2", v: "Moisturizer · calma", pos: "right-[-12%] top-[44%]" },
  { k: "500 ml", v: "Formato clínico", pos: "left-[-8%] bottom-[14%]" },
];

interface Props {
  /** Side of the slide where the video sits on desktop. */
  videoSide?: "left" | "right";
  trust: ReadonlyArray<{ icon: LucideIcon; label: string }>;
}

/**
 * First slide of /tienda: laboratory backdrop, copy on one side and the
 * product animation (vertical video) on the other.
 */
export function StoreLabHero({ videoSide = "right", trust }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [clip, setClip] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  // Restart playback whenever the clip changes (autoplay alone only covers the first one).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    v.play().catch(() => {});
  }, [clip]);

  const next = () => setClip((c) => (c + 1) % LAB_CLIPS.length);

  const videoCol = (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: cardY }}
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]"
    >
      {/* gold halo */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(212,175,55,0.28),transparent)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/40 p-2 shadow-[0_40px_90px_-30px_rgba(13,13,13,0.45)] backdrop-blur-md">
        <div className="relative aspect-[464/832] overflow-hidden rounded-[1.6rem] bg-[#dfe1e4]">
          <video
            ref={videoRef}
            key={LAB_CLIPS[clip].src}
            className="absolute inset-0 h-full w-full object-cover"
            src={LAB_CLIPS[clip].src}
            poster={LAB_CLIPS[clip].poster}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={next}
            aria-label="Paso 1 Treatment y Paso 2 Moisturizer girando en el laboratorio Cosalka"
          />
          {/* scan line */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/25 to-transparent"
            animate={{ top: ["-15%", "105%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 backdrop-blur-sm">
            <span className="ring-pulse h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.28em] text-white/85">
              Laboratorio Cosalka
            </span>
          </div>
        </div>

        {/* clip indicator */}
        <div className="flex items-center justify-center gap-2 py-3">
          {LAB_CLIPS.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => setClip(i)}
              aria-label={`Ver video ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === clip ? "w-8 bg-gold" : "w-3 bg-black/20 hover:bg-black/35"
              }`}
            />
          ))}
        </div>
      </div>

      {/* floating spec chips */}
      {LAB_CHIPS.map((chip, i) => (
        <motion.div
          key={chip.k}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.9 + i * 0.15 },
            scale: { duration: 0.6, delay: 0.9 + i * 0.15 },
            y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 },
          }}
          className={`absolute hidden rounded-2xl border border-white/80 bg-white/80 px-4 py-2.5 shadow-[0_18px_40px_-20px_rgba(13,13,13,0.4)] backdrop-blur-md md:block ${chip.pos}`}
        >
          <p className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-gold-deep">{chip.k}</p>
          <p className="mt-0.5 text-[12px] font-medium text-ink">{chip.v}</p>
        </motion.div>
      ))}
    </motion.div>
  );

  const copyCol = (
    <div className="relative">
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/70 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.32em] text-black/55 backdrop-blur-sm"
      >
        <FlaskConical size={12} className="text-gold-deep" strokeWidth={1.75} />
        Tienda oficial · Nutragen por Cosalka
      </motion.p>

      <GlowTitle
        as="h1"
        mode="mount"
        delay={0.1}
        className="mt-6 text-[clamp(2.4rem,5.6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink"
        lines={[
          [
            { t: "La " },
            { t: "colección", c: "gold-text glow-gold" },
            { t: " completa." },
          ],
        ]}
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.3em] text-black/50"
      >
        Tecnología nutragenética · 500 ml · acompañamiento 30 días
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-6 max-w-md text-[15px] leading-relaxed text-black/60"
      >
        Formulado y envasado en nuestro laboratorio en México. Dos pasos, una rutina:
        Treatment para el picor y las escamas, Moisturizer para la hidratación profunda.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <a
          href="#catalogo"
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.26em] text-white transition-colors hover:bg-graphite"
        >
          Ver el catálogo
          <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
        </a>
        <Link
          href="/producto/paquete-doble-accion"
          className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/70 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.26em] text-ink backdrop-blur-sm transition-colors hover:border-gold"
        >
          Protocolo completo
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </motion.div>

      {/* trust strip */}
      <motion.ul
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-10 grid grid-cols-2 gap-3"
        aria-label="Ventajas de la tienda"
      >
        {trust.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-xl border border-black/[0.08] bg-white/75 px-4 py-3.5 backdrop-blur-sm"
          >
            <Icon size={15} className="shrink-0 text-gold-deep" strokeWidth={1.75} />
            <span className="text-[10px] uppercase leading-snug tracking-[0.14em] text-black/55">
              {label}
            </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Laboratorio Cosalka"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* ── laboratory backdrop ─────────────────────────────── */}
      <motion.div aria-hidden style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div
          className="absolute inset-[-6%] scale-110 bg-cover bg-center blur-[18px] saturate-[0.85]"
          style={{ backgroundImage: "url(/images/client/laboratorio-fondo.jpg)" }}
        />
        {/* clinical light wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-[#eef0f2]/55 to-paper" />
        {/* lab tile grid */}
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(13,13,13,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(13,13,13,0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* ceiling light strips */}
        <div className="absolute inset-x-0 top-0 flex justify-center gap-[12vw] pt-20 opacity-70">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-[14vw] rounded-full bg-white shadow-[0_0_40px_12px_rgba(255,255,255,0.9)]"
            />
          ))}
        </div>
      </motion.div>

      <div
        className={`mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-32 sm:px-10 sm:pt-36 lg:gap-16 ${
          videoSide === "right" ? "lg:grid-cols-[1.1fr_0.9fr]" : "lg:grid-cols-[0.9fr_1.1fr]"
        }`}
      >
        {videoSide === "right" ? (
          <>
            {copyCol}
            {videoCol}
          </>
        ) : (
          <>
            {videoCol}
            {copyCol}
          </>
        )}
      </div>
    </section>
  );
}
