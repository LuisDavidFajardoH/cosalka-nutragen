"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

/**
 * LabBackdrop — fixed WebGL layer behind the page: a field of gold
 * molecular structures (hexagonal / octagonal rings with side chains, like
 * chemical diagrams) and one giant DNA double helix. Both move with the
 * scroll: the molecules drift up in parallax and the helix turns and
 * travels as the visitor reads. Light on purpose (instanced spheres +
 * line segments), fewer molecules on phones, static frame when the user
 * prefers reduced motion; the canvas stops drawing in hidden tabs.
 */

const GOLD = "#c49b2f";
const GOLD_SOFT = "#d9bc6a";
const SILVER = "#9ea3ab";

function scrollProgress(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

/** Tiny deterministic PRNG so server/client and reloads match. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── molecules ──────────────────────────────────────────────────────── */

interface MoleculeSpec {
  atoms: THREE.Vector3[];
  bonds: [number, number][];
  position: THREE.Vector3;
  rotation: THREE.Euler;
  spin: THREE.Vector3;
  scale: number;
}

/** A ring of `sides` atoms (benzene-like), optionally fused with a second ring, plus side chains. */
function buildMolecule(rand: () => number): Pick<MoleculeSpec, "atoms" | "bonds"> {
  const sides = rand() < 0.62 ? 6 : 8;
  const r = 1;
  const atoms: THREE.Vector3[] = [];
  const bonds: [number, number][] = [];

  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    atoms.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
    bonds.push([i, (i + 1) % sides]);
  }

  // fused second ring sharing one edge (naphthalene-like)
  if (sides === 6 && rand() < 0.45) {
    const a0 = atoms[0];
    const a1 = atoms[1];
    const mid = a0.clone().add(a1).multiplyScalar(0.5);
    const out = mid.clone().normalize();
    const center = mid.clone().add(out.multiplyScalar(r * Math.cos(Math.PI / 6)));
    const ring: number[] = [0];
    // walk the new hexagon from a0 the long way round to a1
    const ang0 = Math.atan2(a0.y - center.y, a0.x - center.x);
    const ang1 = Math.atan2(a1.y - center.y, a1.x - center.x);
    const diff = Math.atan2(Math.sin(ang1 - ang0), Math.cos(ang1 - ang0));
    const step = diff > 0 ? -Math.PI / 3 : Math.PI / 3;
    for (let k = 1; k < 5; k++) {
      const ang = ang0 + k * step;
      atoms.push(new THREE.Vector3(center.x + Math.cos(ang) * r, center.y + Math.sin(ang) * r, 0));
      ring.push(atoms.length - 1);
    }
    ring.push(1);
    for (let k = 0; k < ring.length - 1; k++) bonds.push([ring[k], ring[k + 1]]);
  }

  // side chains: 1–3 short branches pointing outward
  const ringCount = sides;
  const branches = 1 + Math.floor(rand() * 3);
  for (let b = 0; b < branches; b++) {
    const i = Math.floor(rand() * ringCount);
    const base = atoms[i];
    const dir = base.clone().normalize();
    let prev = i;
    let p = base.clone();
    const len = 1 + Math.floor(rand() * 2);
    for (let s = 0; s < len; s++) {
      const zig = (s % 2 === 0 ? 1 : -1) * 0.5;
      const perp = new THREE.Vector3(-dir.y, dir.x, 0).multiplyScalar(zig);
      p = p.clone().add(dir.clone().multiplyScalar(0.86)).add(perp);
      p.z = (rand() - 0.5) * 0.5;
      atoms.push(p);
      bonds.push([prev, atoms.length - 1]);
      prev = atoms.length - 1;
    }
  }

  return { atoms, bonds };
}

function Molecule({ spec, progress }: { spec: MoleculeSpec; progress: { current: number } }) {
  const group = useRef<THREE.Group>(null);
  const atomsRef = useRef<THREE.InstancedMesh>(null);

  const bondGeo = useMemo(() => {
    const pts: number[] = [];
    for (const [a, b] of spec.bonds) {
      pts.push(spec.atoms[a].x, spec.atoms[a].y, spec.atoms[a].z);
      pts.push(spec.atoms[b].x, spec.atoms[b].y, spec.atoms[b].z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [spec]);

  useEffect(() => {
    const mesh = atomsRef.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    spec.atoms.forEach((a, i) => {
      const s = i < 6 ? 1 : 0.72;
      m.makeScale(s, s, s).setPosition(a);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [spec]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.x += spec.spin.x * delta;
    g.rotation.y += spec.spin.y * delta;
    g.rotation.z += spec.spin.z * delta;
    // parallax: deeper molecules travel less
    const depth = 1 - (spec.position.z + 8) / 12; // ~0 near, ~1 far
    g.position.y = spec.position.y + progress.current * (34 - depth * 12);
    g.position.x = spec.position.x + Math.sin(state.clock.elapsedTime * 0.12 + spec.position.y) * 0.12;
  });

  return (
    <group ref={group} position={spec.position} rotation={spec.rotation} scale={spec.scale}>
      <lineSegments geometry={bondGeo}>
        <lineBasicMaterial color={GOLD} transparent opacity={0.55} />
      </lineSegments>
      <instancedMesh ref={atomsRef} args={[undefined, undefined, spec.atoms.length]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color={GOLD_SOFT} metalness={0.45} roughness={0.32} />
      </instancedMesh>
    </group>
  );
}

function MoleculeField({ count, progress }: { count: number; progress: { current: number } }) {
  const { viewport } = useThree();
  const width = Math.max(viewport.width, 6);

  const specs = useMemo<MoleculeSpec[]>(() => {
    const rand = mulberry32(20251215);
    return Array.from({ length: count }, (_, i) => {
      const { atoms, bonds } = buildMolecule(rand);
      // spread evenly down the page, alternating sides so the copy column stays clean
      const band = i / count;
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (width * 0.18 + rand() * width * 0.3);
      const y = 5 - band * 38 + (rand() - 0.5) * 2;
      const z = -7 + rand() * 7;
      return {
        atoms,
        bonds,
        position: new THREE.Vector3(x, y, z),
        rotation: new THREE.Euler(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI),
        spin: new THREE.Vector3((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.08),
        scale: 0.42 + rand() * 0.38,
      };
    });
  }, [count, width]);

  return (
    <>
      {specs.map((s, i) => (
        <Molecule key={i} spec={s} progress={progress} />
      ))}
    </>
  );
}

/* ── DNA helix ──────────────────────────────────────────────────────── */

function DnaHelix({ progress, compact }: { progress: { current: number }; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const strandA = useRef<THREE.InstancedMesh>(null);
  const strandB = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();

  const PAIRS = compact ? 46 : 72;
  const RADIUS = 1.05;
  const RISE = 0.34; // vertical distance between base pairs
  const TWIST = 0.56; // radians between base pairs
  const length = PAIRS * RISE;

  const { a, b, rungs, backbone } = useMemo(() => {
    const a: THREE.Vector3[] = [];
    const b: THREE.Vector3[] = [];
    const rungPts: number[] = [];
    const bb: number[] = [];
    for (let i = 0; i < PAIRS; i++) {
      const t = i * TWIST;
      const y = i * RISE - length / 2;
      const pa = new THREE.Vector3(Math.cos(t) * RADIUS, y, Math.sin(t) * RADIUS);
      const pb = new THREE.Vector3(Math.cos(t + Math.PI) * RADIUS, y, Math.sin(t + Math.PI) * RADIUS);
      a.push(pa);
      b.push(pb);
      // base pair as two halves (two "bases" meeting in the middle)
      rungPts.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z);
      if (i > 0) {
        bb.push(a[i - 1].x, a[i - 1].y, a[i - 1].z, pa.x, pa.y, pa.z);
        bb.push(b[i - 1].x, b[i - 1].y, b[i - 1].z, pb.x, pb.y, pb.z);
      }
    }
    const rungs = new THREE.BufferGeometry();
    rungs.setAttribute("position", new THREE.Float32BufferAttribute(rungPts, 3));
    const backbone = new THREE.BufferGeometry();
    backbone.setAttribute("position", new THREE.Float32BufferAttribute(bb, 3));
    return { a, b, rungs, backbone };
  }, [PAIRS, length]);

  useEffect(() => {
    const m = new THREE.Matrix4();
    a.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z);
      strandA.current?.setMatrixAt(i, m);
    });
    b.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z);
      strandB.current?.setMatrixAt(i, m);
    });
    if (strandA.current) strandA.current.instanceMatrix.needsUpdate = true;
    if (strandB.current) strandB.current.instanceMatrix.needsUpdate = true;
  }, [a, b]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const k = 1 - Math.exp(-delta * 2.4);
    // slow idle spin + a full extra turn and a half across the page
    const targetRot = state.clock.elapsedTime * 0.09 + p * Math.PI * 3;
    g.rotation.y += (targetRot - g.rotation.y) * k;
    // the helix climbs as the page scrolls
    const targetY = -3 + p * 9;
    g.position.y += (targetY - g.position.y) * k;
  });

  const x = compact ? viewport.width * 0.32 : Math.min(viewport.width * 0.36, 6.2);

  return (
    <group position={[x, 0, -3.2]} rotation={[0, 0, compact ? 0.32 : 0.22]}>
      <group ref={group} scale={compact ? 0.8 : 1.15}>
        <lineSegments geometry={backbone}>
          <lineBasicMaterial color={GOLD} transparent opacity={0.7} />
        </lineSegments>
        <lineSegments geometry={rungs}>
          <lineBasicMaterial color={SILVER} transparent opacity={0.45} />
        </lineSegments>
        <instancedMesh ref={strandA} args={[undefined, undefined, a.length]}>
          <sphereGeometry args={[0.085, 12, 12]} />
          <meshStandardMaterial color={GOLD} metalness={0.55} roughness={0.3} />
        </instancedMesh>
        <instancedMesh ref={strandB} args={[undefined, undefined, b.length]}>
          <sphereGeometry args={[0.085, 12, 12]} />
          <meshStandardMaterial color={SILVER} metalness={0.6} roughness={0.28} />
        </instancedMesh>
      </group>
    </group>
  );
}

/* ── pointer rig: the whole lab leans gently toward the cursor ────────── */

function PointerRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 1.6);
    g.rotation.y += (target.current.x * 0.12 - g.rotation.y) * k;
    g.rotation.x += (target.current.y * 0.07 - g.rotation.x) * k;
    g.position.x += (target.current.x * 0.35 - g.position.x) * k;
  });
  return <group ref={group}>{children}</group>;
}

/* ── scene + public component ───────────────────────────────────────── */

function ScrollDriver({ progress, still }: { progress: { current: number }; still: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const read = () => {
      progress.current = scrollProgress();
      if (still) invalidate();
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [progress, still, invalidate]);
  return null;
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function LabBackdrop({ className = "" }: { className?: string }) {
  const progress = useRef(0);
  const [env, setEnv] = useState<{ ok: boolean; compact: boolean; still: boolean } | null>(null);

  useEffect(() => {
    setEnv({
      ok: hasWebGL(),
      compact: window.matchMedia("(max-width: 767px)").matches,
      still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  if (!env?.ok) return null;

  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-0 ${className}`}>
      <Canvas
        dpr={[1, env.compact ? 1.5 : 1.75]}
        frameloop={env.still ? "demand" : "always"}
        camera={{ position: [0, 0, 10], fov: 42, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          // depth fade into the clinical paper tone
          scene.fog = new THREE.Fog("#ececee", 9, 19);
        }}
      >
        <hemisphereLight args={["#ffffff", "#b9b2a0", 1.1]} />
        <directionalLight position={[4, 6, 8]} intensity={1.4} />
        <ScrollDriver progress={progress} still={env.still} />
        <PointerRig>
          <MoleculeField count={env.compact ? 9 : 16} progress={progress} />
          <DnaHelix progress={progress} compact={env.compact} />
        </PointerRig>
      </Canvas>
    </div>
  );
}
