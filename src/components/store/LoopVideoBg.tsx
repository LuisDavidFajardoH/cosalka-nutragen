"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  poster: string;
  /** Seconds of crossfade between the end of the clip and its start. */
  fade?: number;
  className?: string;
}

/**
 * Background video that loops without a visible jump: two stacked copies of
 * the same clip, and shortly before one ends the other restarts from 0 and
 * fades in on top. Useful for AI clips whose last frame doesn't match the first.
 */
export function LoopVideoBg({ src, poster, fade = 1.4, className = "" }: Props) {
  const refs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const [front, setFront] = useState(0);
  const [reduced, setReduced] = useState(false);
  const switching = useRef(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const cur = refs[front].current;
    const other = refs[1 - front].current;
    if (!cur || !other) return;
    switching.current = false;
    cur.play().catch(() => {});

    const onTime = () => {
      if (switching.current || !cur.duration) return;
      if (cur.duration - cur.currentTime <= fade) {
        switching.current = true;
        other.currentTime = 0;
        other.play().catch(() => {});
        setFront(1 - front);
      }
    };
    cur.addEventListener("timeupdate", onTime);
    return () => cur.removeEventListener("timeupdate", onTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [front, fade, reduced]);

  if (reduced) {
    return (
      <div
        className={`bg-cover bg-center ${className}`}
        style={{ backgroundImage: `url(${poster})` }}
        aria-hidden
      />
    );
  }

  return (
    <div className={className} aria-hidden>
      {[0, 1].map((i) => (
        <video
          key={i}
          ref={refs[i]}
          className="absolute inset-0 h-full w-full object-cover"
          style={
            i === front
              ? { opacity: 1, zIndex: 1, transition: `opacity ${fade}s ease-in-out` }
              : // the outgoing clip stays visible underneath until the fade-in completes
                { opacity: 0, zIndex: 0, transition: `opacity 0s linear ${fade}s` }
          }
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          autoPlay={i === 0}
          tabIndex={-1}
        />
      ))}
    </div>
  );
}
