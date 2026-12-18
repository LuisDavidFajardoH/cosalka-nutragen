"use client";

import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * motion-kit — small, reusable motion pieces for the Cosalka pages.
 * Everything here honours `prefers-reduced-motion` (final state, no motion).
 */

/* ── CountUp: numbers that run up when they enter the viewport ───────── */

export function CountUp({
  value,
  duration = 1.8,
  delay = 0,
  className = "",
  startOnMount = false,
}: {
  /** e.g. "95%", "+500", "12", "4.9" — prefix/suffix are kept. */
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
  /** Start immediately (for the hero) instead of on scroll-in. */
  startOnMount?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  const prefix = m?.[1] ?? "";
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const suffix = m?.[3] ?? "";
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [shown, setShown] = useState(reduce || !m ? value : `${prefix}0${suffix}`);

  useEffect(() => {
    if (!m || reduce) return setShown(value);
    if (!startOnMount && !inView) return;
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(`${prefix}${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, startOnMount, reduce, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      {shown}
    </span>
  );
}

/* ── ScrollProgress: thin gold reading bar on top of the viewport ────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft shadow-[0_0_12px_rgba(212,175,55,0.7)]"
    />
  );
}

/* ── VelocityMarquee: brand words that speed up and skew with the scroll ─ */

function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

export function VelocityMarquee({
  words,
  baseSpeed = 2.2,
  reverse = false,
  outline = false,
}: {
  words: string[];
  baseSpeed?: number;
  reverse?: boolean;
  outline?: boolean;
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 380 });
  const factor = useTransform(smooth, [-1600, 0, 1600], [-4, 0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2400, 0, 2400], [7, 0, -7]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(reverse ? -1 : 1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseSpeed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = reverse ? 1 : -1;
    else if (f > 0) dir.current = reverse ? -1 : 1;
    move += dir.current * move * Math.abs(f);
    baseX.set(baseX.get() - move);
  });

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span
            className={`px-6 text-[clamp(2.4rem,6.5vw,6rem)] font-medium leading-none tracking-[-0.045em] sm:px-10 ${
              outline ? "text-transparent [-webkit-text-stroke:1.2px_rgba(157,124,38,0.75)]" : "gold-text"
            }`}
          >
            {w}
          </span>
          <svg width="26" height="26" viewBox="0 0 24 24" className="shrink-0 text-gold" aria-hidden>
            <path d="M12 2l8.66 5v10L12 22l-8.66-5V7z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden py-2" aria-hidden>
      <motion.div style={{ x, skewX: skew }} className="flex w-max will-change-transform">
        {row}
        {row}
      </motion.div>
    </div>
  );
}

/* ── TiltCard: subtle 3D tilt + gold glare that follows the pointer ──── */

export function TiltCard({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 220, damping: 22 });
  const ry = useSpring(0, { stiffness: 220, damping: 22 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useTransform(
    [gx, gy] as never,
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x}% ${y}%, rgba(255,236,170,0.28), transparent 45%)`,
  );
  const [hover, setHover] = useState(false);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    setHover(false);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative h-full"
      >
        {children}
        <motion.div
          aria-hidden
          style={{ background: glare, opacity: hover ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        />
      </motion.div>
    </div>
  );
}

/* ── ScanReveal: a gold scan line sweeps once over media as it appears ── */

export function ScanReveal({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
      <motion.div
        initial={{ y: "-10%", opacity: 0 }}
        animate={inView ? { y: ["-10%", "110%"], opacity: [0, 1, 1, 0] } : {}}
        transition={{ duration: 1.5, delay, ease: [0.45, 0, 0.2, 1], times: [0, 0.15, 0.85, 1] }}
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_18px_4px_rgba(212,175,55,0.55)]"
      />
      <motion.div
        initial={{ scaleY: 1 }}
        animate={inView ? { scaleY: 0 } : {}}
        transition={{ duration: 1.5, delay, ease: [0.45, 0, 0.2, 1] }}
        className="absolute inset-0 origin-bottom bg-white/70 backdrop-blur-[2px]"
      />
    </div>
  );
}

/* ── DnaScramble: text "decodes" through DNA bases (A·T·C·G) on view ── */

const BASES = "ATCGATCG·";

export function DnaScramble({
  text,
  duration = 1100,
  delay = 0,
  className = "",
}: {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    let start: number | undefined;
    const step = (now: number) => {
      if (start === undefined) start = now + delay;
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      const fixed = Math.floor(p * text.length);
      let next = text.slice(0, fixed);
      for (let i = fixed; i < text.length; i++) {
        const ch = text[i];
        next += ch === " " || ch === "·" ? ch : BASES[Math.floor(Math.random() * BASES.length)];
      }
      setOut(next);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, duration, delay]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
