"use client";

import { motion } from "framer-motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const P = (f: string) => `${BASE}/projects/hybrid-rocket-feed-system/${f}`;

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

/* ── Framed figure in blueprint style ──────────────────────────── */
function Frame({
  src, label, tag, video, poster, className = "",
}: {
  src: string; label: string; tag?: string;
  video?: boolean; poster?: string; className?: string;
}) {
  return (
    <motion.figure {...reveal} className={`cryo-frame group ${className}`}>
      <div className="relative overflow-hidden rounded-[8px]">
        {tag && (
          <span className="absolute top-3 left-3 z-10 px-2 py-1 text-[9px] tracking-[0.2em] text-white bg-[#0091ff]/90 rounded-sm"
            style={{ fontFamily: "var(--font-geist-mono)" }}>{tag}</span>
        )}
        {video ? (
          <video src={src} poster={poster} controls preload="none"
            className="w-full h-full object-cover block" style={{ background: "#eaf1f8" }} />
        ) : (
          <img src={src} alt={label} loading="lazy" decoding="async"
            className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-[1.04]" />
        )}
      </div>
      <figcaption className="mt-3 flex items-start gap-2 text-[11px] tracking-[0.04em] text-[#43586f] leading-snug"
        style={{ fontFamily: "var(--font-geist-mono)" }}>
        <span className="text-[#0091ff] mt-px">↳</span>{label}
      </figcaption>
    </motion.figure>
  );
}

/* ── Sheet wrapper with drawing-sheet number ───────────────────── */
function Sheet({
  num, tag, title, lead, children,
}: {
  num: string; tag: string; title: string; lead: string; children: React.ReactNode;
}) {
  return (
    <section className="relative mx-auto max-w-6xl px-6 md:px-10 py-24 md:py-32">
      {/* ghost sheet number */}
      <span className="pointer-events-none absolute -top-2 right-4 md:right-8 text-[22vw] md:text-[180px] font-bold leading-none text-[#0091ff]/[0.05] select-none"
        style={{ fontFamily: "var(--font-space-grotesk)" }}>{num}</span>

      <motion.div {...reveal} className="relative">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#0091ff] mb-5"
          style={{ fontFamily: "var(--font-geist-mono)" }}>
          <span className="inline-block h-px w-10 bg-[#0091ff]" />{tag}
        </div>
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#0a1a2f] leading-[0.95] mb-7"
          style={{ fontFamily: "var(--font-space-grotesk)" }}>{title}</h2>
        <p className="max-w-2xl text-lg md:text-xl text-[#43586f] font-light leading-relaxed"
          style={{ fontFamily: "var(--font-space-grotesk)" }}>{lead}</p>
      </motion.div>

      <div className="mt-14">{children}</div>
    </section>
  );
}

/* ── Big pulled stat ───────────────────────────────────────────── */
function StatRow({ stats }: { stats: { v: string; u: string; k: string }[] }) {
  return (
    <motion.div {...reveal}
      className="cryo-glass flex flex-wrap items-end gap-x-14 gap-y-8 px-8 md:px-10 py-9">
      {stats.map((s) => (
        <div key={s.k} className="flex items-end gap-3">
          <span className="text-6xl md:text-7xl font-extralight leading-none cryo-headline"
            style={{ fontFamily: "var(--font-space-grotesk)" }}>{s.v}</span>
          <div className="mb-2">
            <div className="text-lg font-light text-[#0091ff]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}>{s.u}</div>
            <div className="text-[10px] tracking-[0.25em] text-[#6b7f96] mt-0.5"
              style={{ fontFamily: "var(--font-geist-mono)" }}>{s.k}</div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function CryoSheets() {
  return (
    <div className="relative z-10">
      {/* divider */}
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0091ff]/40 to-transparent" />
      </div>

      {/* ── SHEET 02 · PLUMBING ─────────────────────────────── */}
      <Sheet num="02" tag="SHEET 02 · PLUMBING"
        title="The whole oxidizer path, on one sheet."
        lead="I owned the feed system end to end — run tank, main valve, relief, and every fitting between them, sized and rated to a 750 psi MEOP. Discharge coefficients and line losses were modeled in Python, then checked against the hardware on the bench.">
        <div className="space-y-5">
          <Frame src={P("P&ID.png")} tag="P&ID" className="w-full"
            label="Piping & instrumentation diagram — the complete oxidizer path, valves, and relief in one drawing." />
          <div className="grid md:grid-cols-2 gap-5">
            <Frame src={P("feedsystem_plumbing.JPG")} tag="HARDWARE"
              label="The assembled feed system, plumbed and leak-checked on the test cart." />
            <Frame src={P("FeedSystems_HF2.jpg")} tag="HOT FIRE 2"
              label="Feed system integrated and pressurized for the second hot-fire campaign." />
          </div>
          <StatRow stats={[
            { v: "750", u: "psi", k: "MEOP" },
            { v: "586", u: "lbf", k: "THRUST TARGET" },
          ]} />
        </div>
      </Sheet>

      {/* ── SHEET 03 · STRUCTURE ────────────────────────────── */}
      <Sheet num="03" tag="SHEET 03 · STRUCTURE"
        title="FEA to the margin, backed by hand calcs."
        lead="Endcaps, tank wall, and thrust brackets were taken through ANSYS to the required factors of safety — and every result was backed by a hand calculation. Nothing left the bench until the analysis and the hardware agreed.">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-5">
          <Frame src={P("hoop_stress_fea.png")} tag="HOOP STRESS"
            label="Hoop stress in the tank wall — half-symmetry model to resolve the gradient through the thickness." />
          <div className="grid grid-rows-2 gap-5">
            <Frame src={P("endcap_fea.png")} tag="ENDCAP"
              label="Endcap von Mises, sized to the required FoS." />
            <Frame src={P("endcap_mesh.png")} tag="MESH"
              label="Mesh refinement around the bolt circle." />
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-5">
          <Frame src={P("bracket_fea.png")} tag="BRACKET"
            label="Thrust bracket FEA under max load." />
          <Frame src={P("bolt_calcs.png")} tag="HAND CALC"
            label="Bolt calculations backing the FEA." />
          <Frame src={P("me_and_endcap.PNG")} tag="MACHINED"
            label="One of the finished endcaps, straight off the mill." />
        </div>
      </Sheet>

      {/* ── SHEET 04 · HOT FIRE ─────────────────────────────── */}
      <Sheet num="04" tag="SHEET 04 · HOT FIRE"
        title="Out to the high desert, and lit."
        lead="At the Mojave range the sequence never changes: hydrostatic proof, then cold-flow water tests to tune the system, then the static fire. Rigor on paper means nothing until you stand behind the berm and watch it hold.">
        <div className="space-y-5">
          <Frame src={P("static_fire.mp4")} video poster={P("static_fire_poster.jpg")} tag="STATIC FIRE"
            label="Static fire — the feed system delivering oxidizer at full chamber pressure." className="w-full" />
          <div className="grid md:grid-cols-2 gap-5">
            <Frame src={P("hydrostat.png")} tag="HYDROSTATIC"
              label="Hydrostatic proof to MEOP — water, not propellant, before anything gets lit." />
            <Frame src={P("waterflow_data.png")} tag="COLD-FLOW"
              label="Cold-flow water test data — validating discharge coefficients and line losses against the model." />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <Frame src={P("Mach_diamonds.JPG")} tag="PLUME"
              label="Mach diamonds standing in the exhaust — the nozzle running supersonic." />
            <Frame src={P("fire.jpg")} tag="FULL THRUST"
              label="Full thrust on the stand." />
          </div>
          <StatRow stats={[
            { v: "586", u: "lbf", k: "THRUST" },
            { v: "750", u: "psi", k: "MEOP" },
            { v: "13.4k", u: "ft", k: "APOGEE TARGET" },
          ]} />
        </div>
      </Sheet>

      {/* ── Closing CTA ─────────────────────────────────────── */}
      <section className="relative mx-auto max-w-6xl px-6 md:px-10 pb-36">
        <motion.div {...reveal} className="cryo-glass px-8 md:px-14 py-16 text-center">
          <div className="text-[11px] tracking-[0.32em] text-[#0091ff] mb-5"
            style={{ fontFamily: "var(--font-geist-mono)" }}>// NEXT</div>
          <h3 className="text-3xl md:text-5xl font-light text-[#0a1a2f] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Building the next one in liquid.
          </h3>
          <p className="max-w-xl mx-auto text-[#43586f] text-lg font-light leading-relaxed mb-9"
            style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Prometheus taught me a feed system end to end. Now I&apos;m leading one for UCLA&apos;s first
            liquid rocket — LOX / ethanol, pressure-fed. If that&apos;s the kind of work your team does, let&apos;s talk.
          </p>
          <a href="mailto:olemkecher@g.ucla.edu"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-white bg-[#0091ff] text-[12px] tracking-[0.2em] shadow-[0_12px_30px_-10px_#0091ff] hover:bg-[#0a7fe0] transition-colors"
            style={{ fontFamily: "var(--font-geist-mono)" }}>
            GET IN TOUCH →
          </a>
        </motion.div>
      </section>
    </div>
  );
}
