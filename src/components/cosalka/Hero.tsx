"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CountUp, DnaScramble } from "./motion-kit";
import { HexField } from "./HexField";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Star, Truck } from "lucide-react";
import { scrollToSection } from "@/hooks/use-smooth-scroll";
import { EFECTIVIDAD, FLAGSHIP_SLUG, HERO } from "@/lib/cosalka/content";
import { CrossfadeVideo } from "@/components/store/CrossfadeVideo";
import { GlowTitle } from "./GlowTitle";
import { GlbBottleStage } from "./three/GlbBottle";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

const LAB_BG = [
  { src: "/videos/tienda-laboratorio-fondo.mp4", poster: "/videos/posters/tienda-laboratorio-fondo.jpg" },
];

/**
 * Hero — clinical-white dermatology lab: the lab footage plays behind the
 * CLIENT'S REAL 3D bottle (white_mesh.glb, printed label + gold cap),
 * washed to white so the copy stays legible. Sells from the very first
 * viewport: 95% efficacy, rating row, dual CTA, delivery + guarantee chips.
 */
export function Hero() {
  const add = useCart((s) => s.add);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  // copy drifts up and fades as the hero leaves; the stage zooms in slightly
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const copyO = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const buyNow = () => {
    add(FLAGSHIP_SLUG);
    toast.success("Paquete Doble Acción añadido a la cesta");
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* ── 3D stage — the real bottle, upgraded ─────────────────── */}
      <motion.div className="absolute inset-0" aria-hidden style={{ scale: stageScale }}>
        <div className="absolute inset-0 bg-[#f3f3f4]" />
        {/* the lab itself, slowly looping */}
        <CrossfadeVideo
          clips={LAB_BG}
          fade={1.4}
          className="absolute inset-[-2%] scale-[1.03]"
          label="Laboratorio Cosalka"
        />
        {/* clinical white wash — copy side opaque, product side breathes */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/62 to-white/10" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
        {/* gold aura behind the product */}
        <div
          className="absolute right-[-8%] top-1/2 h-[76vh] w-[58vw] -translate-y-1/2"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(212,175,55,0.14) 55%, transparent 74%)",
          }}
        />
        {/* interactive honeycomb — lights up under the cursor, ripples on click */}
        <HexField className="[mask-image:linear-gradient(to_right,black_0%,black_35%,transparent_80%)]" />
        <GlbBottleStage />
        {/* narrow screens: the bottle floats behind the headline, so ghost it */}
        <div className="absolute inset-0 hidden bg-white/70 [@media(max-aspect-ratio:146/100)]:block" />
        {/* blend into the paper page */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#ececee] to-transparent sm:h-40" />
      </motion.div>

      {/* ── copy column ─────────────────────────────────────────── */}
      <motion.div
        style={{ y: copyY, opacity: copyO }}
        className="relative z-10 mx-auto w-full max-w-[1700px] px-5 pb-24 pt-32 sm:px-10 sm:pb-28"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/70 px-4 py-1.5 font-mono text-[9px] uppercase tracking-[0.36em] text-gold-deep backdrop-blur-md sm:text-[10px]"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.9)]" />
            <DnaScramble text={HERO.kicker} duration={1400} delay={350} />
          </motion.p>

          <GlowTitle
            as="h1"
            mode="mount"
            delay={0.45}
            stagger={0.024}
            charClassName=""
            className="text-left text-[clamp(2.6rem,5.85vw,5.35rem)] font-medium leading-[0.99] tracking-[-0.049em] text-ink"
            lines={[
              [
                { t: "¿Te " },
                { t: "engañan", c: "gold-text glow-gold" },
                { t: " con" },
              ],
              [{ t: "tu propia piel?" }],
            ]}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.9 }}
            className="mt-7 max-w-md text-left font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.3em] text-black/60 sm:text-[10.5px]"
          >
            {HERO.sub}
          </motion.p>

          {/* clinical efficacy — the headline number */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-gold/35 bg-white/75 py-3 pl-4 pr-6 shadow-[0_14px_40px_rgba(157,124,38,0.14)] backdrop-blur-md"
            data-testid="hero-efectividad"
          >
            <span className="gold-text text-[2.6rem] font-semibold leading-none tracking-[-0.04em]">
              <CountUp value={EFECTIVIDAD.value} startOnMount delay={1.15} duration={2.2} />
            </span>
            <span className="text-[10px] font-semibold uppercase leading-snug tracking-[0.24em] text-ink">
              {EFECTIVIDAD.label}
              <span className="mt-0.5 block font-mono text-[8.5px] font-normal tracking-[0.18em] text-black/50">
                Fórmula nutragenética
              </span>
            </span>
          </motion.div>

          {/* social proof — sells before the fold */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="flex items-center gap-1.5" aria-label="Calificación 4.9 de 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-gold text-gold drop-shadow-[0_0_6px_rgba(212,175,55,0.55)]"
                />
              ))}
              <span className="ml-1.5 text-[12px] font-semibold tracking-wide text-ink">
                4.9/5
              </span>
            </span>
            <span className="h-4 w-px bg-black/20" aria-hidden />
            <span className="text-[11.5px] tracking-wide text-black/60">
              +2,300 pieles acompañadas
            </span>
            <span className="hidden h-4 w-px bg-black/20 sm:block" aria-hidden />
            <span className="hidden text-[11.5px] tracking-wide text-black/60 sm:block">
              Resultados reales · sin filtros
            </span>
          </motion.div>

          {/* CTAs — interactive layer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.5 }}
            className="pointer-events-auto relative z-30 mt-10 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row"
          >
            <button
              onClick={buyNow}
              data-testid="hero-buy"
              className="group relative h-13 w-full cursor-pointer overflow-hidden rounded-full bg-gold px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-graphite shadow-[0_14px_44px_rgba(212,175,55,.4)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_56px_rgba(212,175,55,.55)] focus-visible:ring-2 focus-visible:ring-gold-soft sm:w-auto"
            >
              <span className="relative z-10">Comprar ahora</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

            <Link
              href="/tienda"
              data-testid="hero-store"
              className="group inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-black/15 bg-white/70 px-10 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink outline-none backdrop-blur-md transition-all duration-300 hover:border-gold hover:text-gold-deep focus-visible:ring-2 focus-visible:ring-gold/60 sm:w-auto"
            >
              Ver productos
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* delivery + guarantee micro-chips */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.85 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            <li className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-black/55">
              <Truck size={13} className="text-gold-deep" />
              Envío 24–72 h · gratis desde $1,500
            </li>
            <li className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-black/55">
              <ShieldCheck size={13} className="text-gold-deep" />
              Garantía de resultados · 30 días
            </li>
          </motion.ul>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 1 }}
        onClick={() => scrollToSection("oferta")}
        className="cue-float pointer-events-auto absolute bottom-8 left-1/2 z-30 -translate-x-1/2 cursor-pointer p-2 outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        aria-label="Desliza para ver la oferta"
      >
        <svg width="14" height="26" viewBox="0 0 14 26" fill="none" aria-hidden>
          <path
            d="M7 1v22M1.5 17.5L7 24l5.5-6.5"
            stroke="rgba(20,20,22,0.5)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>
    </section>
  );
}
