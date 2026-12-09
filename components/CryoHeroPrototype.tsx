"use client";

import { useEffect, useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MODEL = `${BASE}/projects/hybrid-rocket-feed-system/Prometheus_Feed_System_2026.glb`;

/* Narrative beats revealed as you scroll the hero. Each maps to a
   camera orbit so the model "scrubs" through views as you read. */
const BEATS = [
  {
    tag: "SHEET 01 · OVERVIEW",
    title: "Feed System Lead",
    body: "UCLA's hybrid rocket — 586 lbf of N₂O/HTPB targeting a 20,000 ft club record. I own the oxidizer plumbing end to end.",
    orbit: "15deg 78deg 105%",
  },
  {
    tag: "SHEET 02 · PLUMBING",
    title: "750 psi MEOP, by design",
    body: "Full architecture — tank, valves, relief, fittings — sized and rated. Discharge coefficients modeled in Python, then checked on the bench.",
    orbit: "135deg 68deg 90%",
  },
  {
    tag: "SHEET 03 · STRUCTURE",
    title: "FEA to the margin",
    body: "Endcaps and brackets validated against required factors of safety. Nothing ships until the analysis and the hardware agree.",
    orbit: "255deg 62deg 80%",
  },
  {
    tag: "SHEET 04 · TEST",
    title: "Cold-flow to static fire",
    body: "Hydrostatic proof, cold-flow, then the fire. Every step taught the same lesson: rigor means nothing until you watch it hold.",
    orbit: "360deg 75deg 100%",
  },
];

export default function CryoHeroPrototype() {
  const mvRef = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  // Load model-viewer
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  // Scroll-scrub: map scroll through the hero to camera orbit + beat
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

        // Which beat are we on
        const seg = 1 / BEATS.length;
        const idx = Math.min(BEATS.length - 1, Math.floor(p / seg));
        setActive(idx);

        // Continuous orbit: interpolate theta across full scroll so the
        // model spins smoothly rather than snapping between beats.
        const mv = mvRef.current as (HTMLElement & { cameraOrbit?: string }) | null;
        if (mv) {
          const theta = 15 + p * 345; // deg
          const phi = 78 - p * 16;
          const radius = 108 - Math.sin(p * Math.PI) * 30; // dolly in then out
          mv.cameraOrbit = `${theta}deg ${phi}deg ${radius}%`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cryo">
      {/* ── Blueprint substrate (fixed) ───────────────────────── */}
      <div className="cryo-grid" aria-hidden />
      <div className="cryo-glow" aria-hidden />

      {/* ── Top bar ───────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-12 py-5">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0094ff] shadow-[0_0_12px_#0094ff]" />
          <span className="text-[13px] tracking-[0.25em] text-[#0a1a2f] font-medium"
            style={{ fontFamily: "var(--font-geist-mono)" }}>OMAR LEMKECHER</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.22em] text-[#4a5e76]"
          style={{ fontFamily: "var(--font-geist-mono)" }}>
          <span>WORK</span><span>ABOUT</span>
          <span className="px-4 py-1.5 border border-[#0a1a2f]/20 rounded-full text-[#0a1a2f]">CONTACT</span>
        </nav>
      </header>

      {/* ── Scroll-scrub hero ─────────────────────────────────── */}
      <div ref={wrapRef} className="relative" style={{ height: "340vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden">

          {/* Model, centered and pinned */}
          <div className="absolute inset-0 flex items-center justify-center">
            <model-viewer
              ref={(el: HTMLElement | null) => { mvRef.current = el; }}
              src={MODEL}
              alt="Hybrid rocket feed system"
              camera-controls
              interpolation-decay={180}
              disable-zoom
              shadow-intensity={0.6}
              exposure={1.15}
              environment-image="neutral"
              style={{
                width: "min(92vw, 1100px)",
                height: "86vh",
                background: "transparent",
                // @ts-expect-error css var
                "--mv-background-color": "transparent",
              }}
            />
            {/* dimension leader lines over the model for blueprint feel */}
            <svg className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden>
              <defs>
                <marker id="tick" markerWidth="6" markerHeight="6" refX="3" refY="3">
                  <circle cx="3" cy="3" r="1.6" fill="#0094ff" />
                </marker>
              </defs>
              <line x1="12%" y1="24%" x2="30%" y2="34%" stroke="#0094ff" strokeWidth="1"
                strokeDasharray="3 3" markerStart="url(#tick)" opacity="0.5" />
              <line x1="88%" y1="70%" x2="68%" y2="60%" stroke="#0094ff" strokeWidth="1"
                strokeDasharray="3 3" markerStart="url(#tick)" opacity="0.5" />
            </svg>
          </div>

          {/* Left: scrubbing caption */}
          <div className="absolute left-6 md:left-12 bottom-24 md:top-1/2 md:-translate-y-1/2 max-w-[380px] z-20">
            <div key={active} className="cryo-beat">
              <div className="text-[11px] tracking-[0.3em] text-[#0094ff] mb-4"
                style={{ fontFamily: "var(--font-geist-mono)" }}>{BEATS[active].tag}</div>
              <h2 className="text-3xl md:text-5xl font-light text-[#0a1a2f] leading-[1.02] tracking-tight mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>{BEATS[active].title}</h2>
              <p className="text-[15px] md:text-base text-[#43586f] leading-relaxed"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>{BEATS[active].body}</p>
            </div>
          </div>

          {/* Right: glass telemetry panel */}
          <div className="hidden md:block absolute right-12 top-1/2 -translate-y-1/2 z-20">
            <div className="cryo-glass w-[220px] p-5">
              <div className="text-[9px] tracking-[0.28em] text-[#6b7f96] mb-4"
                style={{ fontFamily: "var(--font-geist-mono)" }}>TELEMETRY · LIVE</div>
              {[
                { k: "THRUST", v: "586", u: "lbf" },
                { k: "MEOP", v: "750", u: "psi" },
                { k: "APOGEE", v: "13.4k", u: "ft" },
              ].map((s) => (
                <div key={s.k} className="flex items-end justify-between mb-3 last:mb-0">
                  <span className="text-[9px] tracking-[0.2em] text-[#6b7f96]"
                    style={{ fontFamily: "var(--font-geist-mono)" }}>{s.k}</span>
                  <span className="text-2xl font-light text-[#0a1a2f] leading-none"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}>
                    {s.v}<span className="text-[11px] text-[#0094ff] ml-1">{s.u}</span>
                  </span>
                </div>
              ))}
              {/* scrub progress bar */}
              <div className="mt-5 h-[3px] w-full bg-[#0a1a2f]/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#0094ff] rounded-full transition-[width] duration-150"
                  style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          </div>

          {/* Beat ticks (bottom center) */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {BEATS.map((_, i) => (
              <span key={i}
                className={`h-[3px] rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#0094ff]" : "w-3 bg-[#0a1a2f]/20"
                }`} />
            ))}
          </div>

          {/* Hint */}
          {progress < 0.04 && (
            <div className="absolute bottom-8 right-12 text-[10px] tracking-[0.25em] text-[#6b7f96] animate-pulse z-20 hidden md:block"
              style={{ fontFamily: "var(--font-geist-mono)" }}>
              SCROLL TO ROTATE ↓
            </div>
          )}
        </div>
      </div>

      {/* ── Closing panel so there is somewhere to land ───────── */}
      <section className="relative z-10 px-6 md:px-12 py-32 text-center">
        <div className="cryo-glass inline-block px-10 py-8 max-w-xl">
          <div className="text-[11px] tracking-[0.3em] text-[#0094ff] mb-3"
            style={{ fontFamily: "var(--font-geist-mono)" }}>PROTOTYPE · CRYO BLUEPRINT</div>
          <p className="text-lg text-[#0a1a2f] font-light leading-relaxed"
            style={{ fontFamily: "var(--font-space-grotesk)" }}>
            This is a single hero in the ice-white / cryo-blue direction — scroll-scrubbed 3D,
            blueprint substrate, glass telemetry. If it gives you chills, I roll it across the whole site.
          </p>
        </div>
      </section>
    </div>
  );
}
