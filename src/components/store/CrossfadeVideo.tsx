"use client";

import { useEffect, useRef, useState } from "react";

export interface VideoClip {
  src: string;
  poster: string;
}

interface Props {
  /** One clip loops on itself; several play in order and loop. */
  clips: VideoClip[];
  /** Seconds of crossfade between clips (and between the end and start of a loop). */
  fade?: number;
  /** Jump to this clip with a crossfade (e.g. from indicator dots). */
  index?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
  videoClassName?: string;
  label?: string;
}

/**
 * Plays clips without visible cuts: every clip is mounted and preloaded in its
 * own stacked <video>, and shortly before the current one ends the next one
 * restarts from 0 and fades in on top. A single clip is mounted twice so its
 * own loop is crossfaded too (handy for AI clips whose last frame ≠ first).
 */
export function CrossfadeVideo({
  clips,
  fade = 1.2,
  index,
  onIndexChange,
  className = "",
  videoClassName = "",
  label,
}: Props) {
  const layers = clips.length === 1 ? [clips[0], clips[0]] : clips;
  const refs = useRef<Array<HTMLVideoElement | null>>([]);
  const [front, setFront] = useState(0);
  const [reduced, setReduced] = useState(false);
  const switching = useRef(false);
  const onChangeRef = useRef(onIndexChange);
  onChangeRef.current = onIndexChange;

  const clipOf = (layer: number) => layer % clips.length;

  const goTo = (layer: number) => {
    const next = refs.current[layer];
    if (!next) return;
    switching.current = true;
    next.currentTime = 0;
    next.play().catch(() => {});
    setFront(layer);
    onChangeRef.current?.(clipOf(layer));
  };

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // External jump (indicator dots).
  useEffect(() => {
    if (index === undefined || reduced || index === clipOf(front)) return;
    goTo(index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Advance to the next layer shortly before the front one ends.
  useEffect(() => {
    if (reduced) return;
    const cur = refs.current[front];
    if (!cur) return;
    switching.current = false;
    cur.play().catch(() => {});

    const onTime = () => {
      if (switching.current || !cur.duration) return;
      if (cur.duration - cur.currentTime <= fade) goTo((front + 1) % layers.length);
    };
    cur.addEventListener("timeupdate", onTime);
    return () => cur.removeEventListener("timeupdate", onTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [front, fade, reduced, layers.length]);

  if (reduced) {
    return (
      <div
        className={`bg-cover bg-center ${className}`}
        style={{ backgroundImage: `url(${clips[0].poster})` }}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    );
  }

  return (
    <div className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {layers.map((clip, i) => (
        <video
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`absolute inset-0 h-full w-full object-cover ${videoClassName}`}
          style={
            i === front
              ? { opacity: 1, zIndex: 1, transition: `opacity ${fade}s ease-in-out` }
              : // the outgoing clip stays visible underneath until the fade-in completes
                { opacity: 0, zIndex: 0, transition: `opacity 0s linear ${fade}s` }
          }
          src={clip.src}
          poster={clip.poster}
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
