"use client";

import dynamic from "next/dynamic";

/** Client-only, code-split entry so three.js never blocks first paint. */
export const LabBackdropLazy = dynamic(
  () => import("./LabBackdrop").then((m) => m.LabBackdrop),
  { ssr: false, loading: () => null },
);
