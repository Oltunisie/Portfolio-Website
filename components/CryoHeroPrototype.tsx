"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { CryoModelHandle } from "./CryoExplodedModel";

const CryoExplodedModel = dynamic(() => import("./CryoExplodedModel"), { ssr: false });

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MODEL = `${BASE}/projects/hybrid-rocket-feed-system/Exploded_Feed_System_Assembly_v2.glb`;

/* Narrative beats. Each carries 2–3 contextual facts shown on the
   right, specific to what the model is doing at that scroll depth. */
const BEATS = [
  {
    tag: "SHEET 01 · OVERVIEW",
    title: "Feed System\nLead",
    body: "UCLA's hybrid rocket — 586 lbf of N₂O/HTPB chasing a 20,000 ft club record. I own the oxidizer feed system end to end.",
    facts: [
      { k: "VEHICLE", v: "Hybrid · N₂O / HTPB" },
      { k: "ROLE", v: "Feed System Lead" },
      { k: "TEAM", v: "UCLA Rocket Project" },
    ],
  },
  {
    tag: "SHEET 02 · PLUMBING",
    title: "750 psi,\nby design",
    body: "Full plumbing architecture — run tank, main valve, relief, fittings — sized and rated. Discharge coefficients modeled in Python, then verified on the bench.",
    facts: [
      { k: "MEOP", v: "750 psi" },
      { k: "FLOW MODEL", v: "Python · Cd + line losses" },
      { k: "VALVES", v: "Main + relief, sized" },
    ],
  },
  {
    tag: "SHEET 03 · STRUCTURE",
    title: "FEA to\nthe margin",
    body: "Endcaps and brackets taken through ANSYS to the required factors of safety. Nothing leaves the bench until the analysis and the hardware agree.",
    facts: [
      { k: "METHOD", v: "ANSYS · static FEA" },
      { k: "PARTS", v: "Endcaps + brackets" },
      { k: "CRITERION", v: "Required FoS" },
    ],
  },
  {
    tag: "SHEET 04 · HOT FIRE",
    title: "Cold-flow\nto fire",
    body: "Out to the high desert: hydrostatic proof, then cold-flow to tune the system, then the static fire. Rigor means nothing until you watch it hold.",
    facts: [
      { k: "SITE", v: "Mojave desert range" },
      { k: "PROOF", v: "Hydrostatic test" },
      { k: "CAMPAIGN", v: "Cold-flow → static fire" },
    ],
  },
];

export default function CryoHeroPrototype() {
  const modelRef = useRef<CryoModelHandle | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -rect.top / total));
        setProgress(p);
        setActive(Math.min(BEATS.length - 1, Math.floor(p / (1 / BEATS.length))));
        modelRef.current?.update(p);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  // Live HUD readout values
  const theta = (15 + progress * 288).toFixed(0).padStart(3, "0");
  const expl = (progress * 100).toFixed(0).padStart(2, "0");

  return (
    <div className="cryo">
      <div className="cryo-grid" aria-hidden />
      <div className="cryo-glow" aria-hidden />

      {/* Giant ghost watermark */}
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden" aria-hidden>
        <span className="cryo-watermark">PROMETHEUS</span>
      </div>

      {/* Corner crop marks */}
      <div className="cryo-crop cryo-crop-tl" aria-hidden />
      <div className="cryo-crop cryo-crop-tr" aria-hidden />
      <div className="cryo-crop cryo-crop-bl" aria-hidden />
      <div className="cryo-crop cryo-crop-br" aria-hidden />

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-14 py-5">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0091ff] shadow-[0_0_14px_#0091ff]" />
          <span className="text-[13px] tracking-[0.28em] text-[#0a1a2f] font-semibold"
            style={{ fontFamily: "var(--font-geist-mono)" }}>OMAR LEMKECHER</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.22em] text-[#3f5572]"
          style={{ fontFamily: "var(--font-geist-mono)" }}>
          <span className="hover:text-[#0091ff] transition-colors cursor-pointer">WORK</span>
          <span className="hover:text-[#0091ff] transition-colors cursor-pointer">ABOUT</span>
          <span className="px-4 py-1.5 rounded-full text-white bg-[#0091ff] shadow-[0_6px_20px_-6px_#0091ff]">CONTACT</span>
        </nav>
      </header>

      {/* Scroll-scrub hero */}
      <div ref={wrapRef} className="relative" style={{ height: "420vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden">

          {/* Model */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{ width: "min(96vw, 1200px)", height: "90vh" }}>
              <CryoExplodedModel ref={modelRef} src={MODEL} />
            </div>
          </div>

          {/* Left: scrubbing headline */}
          <div className="absolute left-6 md:left-14 bottom-28 md:top-1/2 md:-translate-y-1/2 max-w-[440px] z-20">
            <div key={active} className="cryo-beat">
              <div className="text-[11px] tracking-[0.32em] text-[#0091ff] mb-4 flex items-center gap-3"
                style={{ fontFamily: "var(--font-geist-mono)" }}>
                <span className="inline-block h-px w-8 bg-[#0091ff]" />{BEATS[active].tag}
              </div>
              <h2 className="text-5xl md:text-7xl font-light leading-[0.92] tracking-tight mb-6 whitespace-pre-line cryo-headline"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>{BEATS[active].title}</h2>
              <p className="text-[15px] md:text-[17px] text-[#43586f] leading-relaxed max-w-sm"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>{BEATS[active].body}</p>
            </div>
          </div>

          {/* Right: contextual facts for the active beat */}
          <div className="hidden md:block absolute right-14 top-1/2 -translate-y-1/2 z-20">
            <div key={active} className="cryo-glass w-[260px] p-6 cryo-beat">
              <div className="text-[9px] tracking-[0.3em] text-[#6b7f96] mb-5 flex items-center justify-between"
                style={{ fontFamily: "var(--font-geist-mono)" }}>
                <span>READOUT</span>
                <span className="text-[#0091ff]">{String(active + 1).padStart(2, "0")}/0{BEATS.length}</span>
              </div>
              {BEATS[active].facts.map((f) => (
                <div key={f.k} className="mb-4 last:mb-0">
                  <div className="text-[9px] tracking-[0.22em] text-[#6b7f96] mb-1"
                    style={{ fontFamily: "var(--font-geist-mono)" }}>{f.k}</div>
                  <div className="text-[17px] font-light text-[#0a1a2f] leading-tight"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}>{f.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom-left live HUD */}
          <div className="absolute bottom-7 left-6 md:left-14 z-20 flex items-center gap-5 text-[10px] tracking-[0.2em] text-[#6b7f96]"
            style={{ fontFamily: "var(--font-geist-mono)" }}>
            <span>CAM θ <span className="text-[#0a1a2f]">{theta}°</span></span>
            <span className="hidden sm:inline">EXPLODE <span className="text-[#0091ff]">{expl}%</span></span>
            <div className="flex gap-1.5">
              {BEATS.map((_, i) => (
                <span key={i} className={`h-[3px] rounded-full transition-all duration-300 ${
                  i === active ? "w-7 bg-[#0091ff]" : "w-3 bg-[#0a1a2f]/20"}`} />
              ))}
            </div>
          </div>

          {progress < 0.04 && (
            <div className="absolute bottom-7 right-14 text-[10px] tracking-[0.25em] text-[#0091ff] animate-pulse z-20 hidden md:block"
              style={{ fontFamily: "var(--font-geist-mono)" }}>SCROLL TO EXPLODE ↓</div>
          )}
        </div>
      </div>

      {/* Closing panel */}
      <section className="relative z-10 px-6 md:px-14 py-32 text-center">
        <div className="cryo-glass inline-block px-10 py-8 max-w-xl">
          <div className="text-[11px] tracking-[0.3em] text-[#0091ff] mb-3"
            style={{ fontFamily: "var(--font-geist-mono)" }}>PROTOTYPE · CRYO BLUEPRINT</div>
          <p className="text-lg text-[#0a1a2f] font-light leading-relaxed"
            style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Scroll-driven explode, blueprint substrate, contextual readouts that track the model.
            If this is the feeling, I roll it across the whole site.
          </p>
        </div>
      </section>
    </div>
  );
}
