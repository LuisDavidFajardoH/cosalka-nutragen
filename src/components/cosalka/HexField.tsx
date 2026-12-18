"use client";

import { useEffect, useRef } from "react";

/**
 * HexField — a honeycomb of fine gold hexagons drawn on canvas. Cells under
 * the pointer light up and leave a fading trail; a click sends a ring of
 * light across the comb. Listens on `window` (the landing's <main> is
 * pointer-events:none) and maps the pointer into the host's rect. Without
 * a fine pointer it glows on its own with slow random cells.
 */
export function HexField({
  size = 34,
  fadeMs = 1300,
  className = "",
}: {
  /** Hexagon radius in px. */
  size?: number;
  fadeMs?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const w = Math.sqrt(3) * size; // pointy-top hex width
    const h = 1.5 * size; // vertical step
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    const lit = new Map<number, number>();
    const ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;

    const center = (c: number, r: number) => ({
      x: c * w + (r % 2 ? w / 2 : 0),
      y: r * h,
    });

    const hexPath = (x: number, y: number, s: number) => {
      ctx.moveTo(x + s * Math.cos(Math.PI / 6), y + s * Math.sin(Math.PI / 6));
      for (let k = 1; k <= 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        ctx.lineTo(x + s * Math.cos(a), y + s * Math.sin(a));
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / w) + 2;
      rows = Math.ceil(height / h) + 2;
      draw();
    };

    const cellAt = (x: number, y: number) => {
      // nearest center search over the 3x3 neighbourhood
      const r0 = Math.round(y / h);
      let best = -1;
      let bd = Infinity;
      for (let r = r0 - 1; r <= r0 + 1; r++) {
        if (r < 0 || r >= rows) continue;
        const c0 = Math.round((x - (r % 2 ? w / 2 : 0)) / w);
        for (let c = c0 - 1; c <= c0 + 1; c++) {
          if (c < 0 || c >= cols) continue;
          const p = center(c, r);
          const d = (p.x - x) ** 2 + (p.y - y) ** 2;
          if (d < bd) {
            bd = d;
            best = r * cols + c;
          }
        }
      }
      return best;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      // base comb
      ctx.beginPath();
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const p = center(c, r);
          hexPath(p.x, p.y, size - 1);
        }
      ctx.strokeStyle = "rgba(157,124,38,0.10)";
      ctx.lineWidth = 1;
      ctx.stroke();
      // lit cells
      for (const [i, a] of lit) {
        const p = center(i % cols, Math.floor(i / cols));
        ctx.beginPath();
        hexPath(p.x, p.y, size - 2);
        ctx.fillStyle = `rgba(212,175,55,${0.16 * a})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(196,155,47,${0.75 * a})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (a > 0.6) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196,155,47,${a})`;
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      for (const [i, a] of lit) {
        const n = a - dt / fadeMs;
        if (n <= 0) lit.delete(i);
        else lit.set(i, n);
      }
      // ripples
      const maxR = Math.hypot(width, height);
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        const radius = (now - rp.t) * 0.75;
        if (radius > maxR) {
          ripples.splice(k, 1);
          continue;
        }
        const strength = 1 - (radius / maxR) * 0.8;
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const p = center(c, r);
            if (Math.abs(Math.hypot(p.x - rp.x, p.y - rp.y) - radius) < size * 0.8) {
              const i = r * cols + c;
              if ((lit.get(i) ?? 0) < strength) lit.set(i, strength);
            }
          }
      }
      // ambient glow on touch devices
      if (!fine && Math.random() < 0.06) {
        lit.set(Math.floor(Math.random() * rows * cols), 0.9);
      }
      draw();
      if (visible && (lit.size || ripples.length || !fine)) raf = requestAnimationFrame(tick);
      else raf = 0;
    };

    const kick = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const local = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      return x >= 0 && y >= 0 && x <= rect.width && y <= rect.height ? { x, y } : null;
    };

    const onMove = (e: PointerEvent) => {
      const p = local(e);
      if (!p) return;
      const i = cellAt(p.x, p.y);
      if (i >= 0) {
        lit.set(i, 1);
        kick();
      }
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      if (!p) return;
      ripples.push({ ...p, t: performance.now() });
      kick();
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      if (!fine) kick();
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [size, fadeMs]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
