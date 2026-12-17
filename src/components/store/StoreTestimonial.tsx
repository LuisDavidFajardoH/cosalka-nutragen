"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { fadeUp } from "./fade";

interface Props {
  src: string;
  poster: string;
  name: string;
  /** Short line under the name (who they are / context). */
  caption: string;
  /** Duration label shown on the cover, e.g. "1:30". */
  duration?: string;
}

/** Video testimonial card: poster with play button, real controls once playing. */
export function StoreTestimonial({ src, poster, name, caption, duration }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    setPlaying(true);
    v.play().catch(() => setPlaying(false));
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-10" aria-label="Testimonio">
      <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="mb-8 text-center">
        <p className="font-mono text-[9px] uppercase tracking-[0.34em] text-black/45">
          Testimonio real · sin guion
        </p>
        <h2 className="mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
          En sus <span className="gold-text glow-gold">propias palabras.</span>
        </h2>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-3xl border border-black/[0.08] bg-black shadow-[0_30px_80px_rgba(13,13,13,0.15)]"
      >
        <div className="relative aspect-[720/372] w-full">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster={poster}
            preload="none"
            playsInline
            controls={playing}
            onPause={(e) => {
              if (e.currentTarget.ended) setPlaying(false);
            }}
            onEnded={() => setPlaying(false)}
            aria-label={`Testimonio en video de ${name}`}
          />

          {!playing && (
            <button
              type="button"
              onClick={start}
              className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/45 via-black/5 to-transparent"
              aria-label={`Reproducir el testimonio de ${name}`}
            >
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                <span className="ring-pulse absolute inset-0 rounded-full border border-white/70" />
                <Play size={26} className="ml-1 fill-gold-deep text-gold-deep" strokeWidth={1.5} />
              </span>
              {duration && (
                <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/90 backdrop-blur-sm">
                  {duration}
                </span>
              )}
            </button>
          )}
        </div>

        <figcaption className="flex flex-col gap-1 border-t border-white/10 bg-white/90 px-6 py-4 backdrop-blur-sm sm:flex-row sm:items-baseline sm:justify-between">
          <span className="text-[15px] font-medium tracking-tight text-ink">{name}</span>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.26em] text-black/45">
            {caption}
          </span>
        </figcaption>
      </motion.figure>

      <p className="mt-4 text-center text-[10.5px] tracking-wide text-black/40">
        Experiencias individuales. Los resultados varían según cada piel.
      </p>
    </section>
  );
}
