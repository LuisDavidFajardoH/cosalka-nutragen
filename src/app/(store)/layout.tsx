import { SmoothScroll } from "@/components/store/SmoothScroll";
import { StoreNav } from "@/components/store/StoreNav";
import { StoreFooter } from "@/components/store/StoreFooter";
import { LabBackdropLazy } from "@/components/cosalka/three/LabBackdropLazy";
import { ScrollProgress } from "@/components/cosalka/motion-kit";

const MOTES = [
  { left: "8%", top: "22%", delay: "0s", duration: "13s" },
  { left: "86%", top: "12%", delay: "-4s", duration: "15s" },
  { left: "72%", top: "58%", delay: "-8s", duration: "12s" },
  { left: "22%", top: "72%", delay: "-2s", duration: "16s" },
  { left: "48%", top: "38%", delay: "-6s", duration: "14s" },
  { left: "92%", top: "80%", delay: "-10s", duration: "17s" },
];

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span className="a1" />
        <span className="a2" />
        <span className="a3" />
        {MOTES.map((m, i) => (
          <i
            key={i}
            style={{ left: m.left, top: m.top, animationDelay: m.delay, animationDuration: m.duration }}
          />
        ))}
      </div>
      <LabBackdropLazy />
      <ScrollProgress />
      <div className="relative z-10 flex min-h-screen flex-col bg-paper/45 text-ink selection:bg-gold selection:text-graphite">
        <SmoothScroll />
        <StoreNav />
        <main className="relative flex flex-1 flex-col">{children}</main>
        <StoreFooter />
      </div>
      <div className="grain pointer-events-none fixed inset-0 z-[75]" aria-hidden="true" />
    </>
  );
}
