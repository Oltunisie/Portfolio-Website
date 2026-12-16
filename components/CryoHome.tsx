"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import CryoChrome from "./CryoChrome";

const MONO = "var(--font-geist-mono)";
const SANS = "var(--font-space-grotesk)";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const EMAIL = "olemkecher@ucla.edu";
const GITHUB = "https://github.com/Oltunisie";
const LINKEDIN = "https://www.linkedin.com/in/omar-lemkecher-b02765365/";

const reveal = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: d },
});

function cover(p: Project): string | null {
  const img = p.media?.find((m) => m.type === "image");
  if (img && img.type === "image") return `${BASE}/projects/${p.slug}/${img.file}`;
  return null;
}

/* ── Hero ───────────────────────────────────────────────────────── */
const FIELDS = [
  { k: "INSTITUTION", v: "UCLA Samueli · Los Angeles" },
  { k: "DISCIPLINE", v: "Aerospace · Propulsion & Structures" },
  { k: "AVAILABILITY", v: "Summer 2027 Internship" },
];

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-14 pt-28 pb-20">
      <div className="relative z-10 grid lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-20 items-center w-full max-w-6xl mx-auto">
        {/* Left: identity */}
        <div>
          <motion.div
            {...reveal(0)}
            className="flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#0091ff] mb-7"
            style={{ fontFamily: MONO }}
          >
            <span className="inline-block h-px w-8 bg-[#0091ff]" />
            OL-001 · PORTFOLIO
            <span className="flex items-center gap-1.5 text-[#43586f]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0091ff] animate-pulse" />
              ACTIVE
            </span>
          </motion.div>

          <motion.div {...reveal(0.06)} className="mb-3 text-[11px] tracking-[0.28em] text-[#6b7f96]" style={{ fontFamily: MONO }}>
            ENGINEER
          </motion.div>
          <motion.h1
            {...reveal(0.1)}
            className="text-[clamp(2.8rem,9vw,6rem)] font-light leading-[0.92] tracking-tight cryo-headline mb-9"
            style={{ fontFamily: SANS }}
          >
            Omar
            <br />
            Lemkecher
          </motion.h1>

          <div className="space-y-4 mb-10 border-t border-[#0091ff]/20 pt-6 max-w-lg">
            {FIELDS.map((f, i) => (
              <motion.div
                {...reveal(0.16 + i * 0.06)}
                key={f.k}
                className="grid grid-cols-[9rem_1fr] gap-4 items-baseline"
              >
                <span className="text-[10px] tracking-[0.24em] text-[#6b7f96]" style={{ fontFamily: MONO }}>
                  {f.k}
                </span>
                <span className="text-[15px] md:text-base text-[#0a1a2f]" style={{ fontFamily: SANS }}>
                  {f.v}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div {...reveal(0.4)} className="flex flex-wrap gap-3" style={{ fontFamily: MONO }}>
            <Link
              href="/prototype/#work"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0091ff] text-white text-[11px] tracking-[0.18em] shadow-[0_12px_30px_-10px_#0091ff] hover:bg-[#0a7fe0] transition-colors"
            >
              VIEW WORK
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
            <a
              href={`${BASE}/resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#0091ff]/40 text-[#0a1a2f] text-[11px] tracking-[0.18em] hover:border-[#0091ff] hover:text-[#0091ff] transition-colors"
            >
              RESUME
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <Link
              href="/prototype/#contact"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#0091ff]/40 text-[#0a1a2f] text-[11px] tracking-[0.18em] hover:border-[#0091ff] hover:text-[#0091ff] transition-colors"
            >
              CONTACT
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: portrait in a blueprint frame */}
        <motion.div {...reveal(0.25)} className="hidden lg:block">
          <figure className="cryo-frame">
            <div className="relative overflow-hidden rounded-[8px] aspect-[4/5]">
              <img
                src={`${BASE}/omar-onsite.jpg`}
                alt="Omar at a rocket test site in the Mojave"
                className="absolute inset-0 w-full h-full object-cover object-[62%_30%]"
              />
            </div>
            <figcaption
              className="mt-3 flex items-center gap-2 text-[11px] tracking-[0.04em] text-[#43586f]"
              style={{ fontFamily: MONO }}
            >
              <span className="text-[#0091ff]">↳</span> ON SITE · MOJAVE TEST RANGE
            </figcaption>
          </figure>
        </motion.div>
      </div>

      <div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-[#0091ff] animate-pulse z-10 hidden md:block"
        style={{ fontFamily: MONO }}
      >
        SCROLL ↓
      </div>
    </section>
  );
}

/* ── About ──────────────────────────────────────────────────────── */
const FACTS = [
  { k: "BASED IN", v: "Los Angeles · from Tunisia" },
  { k: "LANGUAGES", v: "French · English" },
  { k: "FIRST SPARK", v: "Zero-g flight with CNES, 2023" },
  { k: "OFF THE CLOCK", v: "Sweet potato fries 🍠 & soccer ⚽" },
];

function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-28 md:py-36 scroll-mt-24">
      <motion.div
        {...reveal(0)}
        className="flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#0091ff] mb-6"
        style={{ fontFamily: MONO }}
      >
        <span className="inline-block h-px w-10 bg-[#0091ff]" />
        SHEET 01 · PROFILE
      </motion.div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20">
        <div className="space-y-6">
          <motion.p
            {...reveal(0.05)}
            className="text-2xl md:text-3xl font-light text-[#0a1a2f] leading-snug"
            style={{ fontFamily: SANS }}
          >
            I&rsquo;m Omar, an aerospace engineering student at UCLA, originally from Tunisia and born in
            Reunion Island. I build rocket propulsion systems — but what pulls me in is the moment a design
            leaves the screen and becomes hardware that fires.
          </motion.p>
          <motion.p {...reveal(0.12)} className="text-lg text-[#43586f] font-light leading-relaxed" style={{ fontFamily: SANS }}>
            My path here wasn&rsquo;t a straight line. I caught the space bug running experiments for a zero-g
            flight over Bordeaux, sharpened it winning national engineering competitions back home in Tunisia,
            and now I lead the feed system on UCLA&rsquo;s hybrid rocket. Every step taught me the same lesson:
            rigorous analysis means nothing until you&rsquo;ve tested it and watched it hold.
          </motion.p>
          <motion.p {...reveal(0.19)} className="text-lg text-[#43586f] font-light leading-relaxed" style={{ fontFamily: SANS }}>
            I do my best work with a hard problem and a team that isn&rsquo;t afraid to be wrong on the way to
            being right. The first tank I built had a near-catastrophic failure that threatened the whole
            project; fixing it taught me more than any lecture ever did.
          </motion.p>
        </div>

        <motion.div {...reveal(0.1)} className="cryo-glass p-6">
          <div className="text-[9px] tracking-[0.3em] text-[#6b7f96] mb-5" style={{ fontFamily: MONO }}>
            QUICK READOUT
          </div>
          {FACTS.map((f) => (
            <div key={f.k} className="py-3 border-b border-[#0091ff]/15 last:border-0">
              <div className="text-[9px] tracking-[0.24em] text-[#6b7f96] mb-1" style={{ fontFamily: MONO }}>
                {f.k}
              </div>
              <div className="text-[17px] font-light text-[#0a1a2f] leading-tight" style={{ fontFamily: SANS }}>
                {f.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Work / projects index ──────────────────────────────────────── */
function ProjectCard({ p, i }: { p: Project; i: number }) {
  const img = cover(p);
  const inner = (
    <div className="cryo-frame h-full group">
      <div className="relative overflow-hidden rounded-[8px] aspect-[16/11] bg-[#dbe7f3]">
        {img ? (
          <img
            src={img}
            alt={p.title}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
              p.comingSoon ? "opacity-70" : "group-hover:scale-[1.05]"
            }`}
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg,#eaf2fb,#d3e3f4)" }}
          />
        )}
        <span
          className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-[0.2em] text-white bg-[#0091ff]/90 rounded-sm"
          style={{ fontFamily: MONO }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        {p.comingSoon ? (
          <span
            className="absolute bottom-3 right-3 px-3 py-1.5 text-[9px] tracking-[0.25em] text-[#0a1a2f] bg-white/80 rounded-full border border-[#0091ff]/30"
            style={{ fontFamily: MONO }}
          >
            UPDATING SOON
          </span>
        ) : (
          <span
            className="absolute bottom-3 right-3 px-3 py-1.5 text-[9px] tracking-[0.25em] text-white bg-[#0091ff] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ fontFamily: MONO }}
          >
            OPEN ↗
          </span>
        )}
      </div>

      <div className="px-1 pt-4 pb-1">
        <p className="text-[10px] tracking-[0.2em] text-[#0091ff] mb-2" style={{ fontFamily: MONO }}>
          {p.tags.slice(0, 4).join(" · ")}
        </p>
        <h3 className="text-xl md:text-2xl font-light text-[#0a1a2f] leading-snug mb-2" style={{ fontFamily: SANS }}>
          {p.title}
        </h3>
        <p className="text-sm text-[#43586f] font-light leading-relaxed line-clamp-2" style={{ fontFamily: SANS }}>
          {p.description}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div {...reveal(i * 0.06)}>
      {p.comingSoon ? (
        <div className="cursor-default select-none">{inner}</div>
      ) : (
        <Link href={`/prototype/projects/${p.slug}/`} className="block h-full">
          {inner}
        </Link>
      )}
    </motion.div>
  );
}

function Work() {
  return (
    <section id="work" className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-28 md:py-36 scroll-mt-24">
      <div className="flex items-end justify-between mb-12">
        <motion.div {...reveal(0)}>
          <div className="flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#0091ff] mb-5" style={{ fontFamily: MONO }}>
            <span className="inline-block h-px w-10 bg-[#0091ff]" />
            SHEET 02 · WORK
          </div>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#0a1a2f] leading-[0.95]" style={{ fontFamily: SANS }}>
            Selected missions.
          </h2>
        </motion.div>
        <span className="hidden md:block text-[10px] tracking-[0.2em] text-[#6b7f96]" style={{ fontFamily: MONO }}>
          {projects.length} PROJECTS
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

/* ── Contact ────────────────────────────────────────────────────── */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-24 pb-32 scroll-mt-24">
      <motion.div {...reveal(0)} className="cryo-glass px-8 md:px-14 py-16">
        <div className="text-[11px] tracking-[0.32em] text-[#0091ff] mb-6" style={{ fontFamily: MONO }}>
          // CONTACT
        </div>
        <h2
          className="text-[clamp(2.4rem,7vw,5rem)] font-extralight text-[#0a1a2f] leading-[0.95] tracking-tight mb-7"
          style={{ fontFamily: SANS }}
        >
          Let&rsquo;s build something
          <br />
          <span className="cryo-headline">that flies.</span>
        </h2>
        <p className="max-w-lg text-lg text-[#43586f] font-light leading-relaxed mb-10" style={{ fontFamily: SANS }}>
          Open to internship opportunities, research collaborations, and conversations about aerospace,
          propulsion, and engineering.
        </p>

        <div className="flex flex-wrap gap-3" style={{ fontFamily: MONO }}>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0091ff] text-white text-[11px] tracking-[0.18em] shadow-[0_12px_30px_-10px_#0091ff] hover:bg-[#0a7fe0] transition-colors"
          >
            {copied ? "COPIED ✓" : `${EMAIL}`}
          </button>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#0091ff]/40 text-[#0a1a2f] text-[11px] tracking-[0.18em] hover:border-[#0091ff] hover:text-[#0091ff] transition-colors"
          >
            LINKEDIN ↗
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#0091ff]/40 text-[#0a1a2f] text-[11px] tracking-[0.18em] hover:border-[#0091ff] hover:text-[#0091ff] transition-colors"
          >
            GITHUB ↗
          </a>
        </div>
      </motion.div>

      <div
        className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[10px] tracking-[0.2em] text-[#6b7f96]"
        style={{ fontFamily: MONO }}
      >
        <span>◆ OL-001 · OMAR LEMKECHER · UCLA SAMUELI SCHOOL OF ENGINEERING</span>
        <span>LOS ANGELES · CALIFORNIA · 2026</span>
      </div>
    </section>
  );
}

export default function CryoHome() {
  return (
    <CryoChrome watermark="AEROSPACE">
      <Hero />
      <About />
      <Work />
      <Contact />
    </CryoChrome>
  );
}
