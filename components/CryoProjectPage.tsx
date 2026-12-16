"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import CryoChrome from "./CryoChrome";

const MONO = "var(--font-geist-mono)";
const SANS = "var(--font-space-grotesk)";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const isVideo = (f: string) => /\.(mp4|webm|mov)$/i.test(f);

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

/* ── Framed figure ─────────────────────────────────────────────── */
function Frame({
  slug,
  file,
  caption,
  tag,
  contain = false,
  className = "",
}: {
  slug: string;
  file: string;
  caption?: string;
  tag?: string;
  contain?: boolean;
  className?: string;
}) {
  const src = `${BASE}/projects/${slug}/${file}`;
  return (
    <motion.figure {...reveal} className={`cryo-frame group ${className}`}>
      <div
        className="relative overflow-hidden rounded-[8px]"
        style={{ background: "#eaf1f8" }}
      >
        {tag && (
          <span
            className="absolute top-3 left-3 z-10 px-2 py-1 text-[9px] tracking-[0.2em] text-white bg-[#0091ff]/90 rounded-sm"
            style={{ fontFamily: MONO }}
          >
            {tag}
          </span>
        )}
        {isVideo(file) ? (
          <video
            src={src}
            controls
            preload="none"
            className="w-full h-full object-cover block"
            style={{ background: "#eaf1f8" }}
          />
        ) : (
          <img
            src={src}
            alt={caption ?? ""}
            loading="lazy"
            decoding="async"
            className={`w-full block ${
              contain
                ? "object-contain"
                : "h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            }`}
          />
        )}
      </div>
      {caption && (
        <figcaption
          className="mt-3 flex items-start gap-2 text-[11px] tracking-[0.04em] text-[#43586f] leading-snug"
          style={{ fontFamily: MONO }}
        >
          <span className="text-[#0091ff] mt-px">↳</span>
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

/* ── Sheet wrapper ─────────────────────────────────────────────── */
function Sheet({
  num,
  tag,
  title,
  lead,
  children,
}: {
  num: string;
  tag: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative mx-auto max-w-6xl px-6 md:px-10 py-20 md:py-28">
      <span
        className="pointer-events-none absolute -top-2 right-4 md:right-8 text-[22vw] md:text-[180px] font-bold leading-none text-[#0091ff]/[0.05] select-none"
        style={{ fontFamily: SANS }}
      >
        {num}
      </span>

      <motion.div {...reveal} className="relative">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#0091ff] mb-5" style={{ fontFamily: MONO }}>
          <span className="inline-block h-px w-10 bg-[#0091ff]" />
          {tag}
        </div>
        {title && (
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#0a1a2f] leading-[0.98] mb-6" style={{ fontFamily: SANS }}>
            {title}
          </h2>
        )}
        {lead &&
          lead.split("\n\n").map((para, i) => (
            <p
              key={i}
              className="max-w-2xl text-lg md:text-xl text-[#43586f] font-light leading-relaxed mb-4 last:mb-0"
              style={{ fontFamily: SANS }}
            >
              {para}
            </p>
          ))}
      </motion.div>

      {children && <div className="mt-12">{children}</div>}
    </section>
  );
}

function Gallery({ slug, items, tag }: { slug: string; items: { file: string; caption?: string }[]; tag?: string }) {
  const cols = items.length === 1 ? "md:grid-cols-1" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 ${cols} gap-5`}>
      {items.map((m) => (
        <Frame key={m.file} slug={slug} file={m.file} caption={m.caption} tag={tag} />
      ))}
    </div>
  );
}

export default function CryoProjectPage({ project: p }: { project: Project }) {
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  // Sheet numbering increments as we add sections.
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  const mediaImages =
    p.media?.filter((m) => m.type === "image" || m.type === "video").map((m) => ({
      file: (m as { file: string }).file,
      caption: (m as { caption?: string }).caption,
    })) ?? [];

  return (
    <CryoChrome watermark={p.title.split(" ")[0].toUpperCase()}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-32 md:pt-40 pb-10">
        <motion.div {...reveal}>
          <Link
            href="/prototype/#work"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-[#0091ff] mb-8 hover:gap-3 transition-all"
            style={{ fontFamily: MONO }}
          >
            ← ALL WORK
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tracking-[0.22em] text-[#6b7f96] mb-6" style={{ fontFamily: MONO }}>
            {p.period && <span>{p.period}</span>}
            {p.status && (
              <span className="flex items-center gap-1.5 text-[#0091ff]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0091ff]" />
                {p.status.toUpperCase()}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(2.6rem,8vw,5.5rem)] font-light tracking-tight leading-[0.95] cryo-headline mb-8" style={{ fontFamily: SANS }}>
            {p.title}
          </h1>
          <p className="max-w-3xl text-xl md:text-2xl text-[#43586f] font-light leading-relaxed mb-10" style={{ fontFamily: SANS }}>
            {p.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-full border border-[#0091ff]/25 text-[10px] tracking-[0.15em] text-[#43586f]"
                style={{ fontFamily: MONO }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Specs */}
        {p.specs && p.specs.length > 0 && (
          <motion.div {...reveal} className="cryo-glass mt-12 grid grid-cols-2 md:grid-cols-3 gap-y-7 gap-x-6 px-8 md:px-10 py-9">
            {p.specs.map((s) => (
              <div key={s.label}>
                <div className="text-[9px] tracking-[0.24em] text-[#6b7f96] mb-1.5" style={{ fontFamily: MONO }}>
                  {s.label}
                </div>
                <div className="text-xl md:text-2xl font-light text-[#0a1a2f] leading-tight" style={{ fontFamily: SANS }}>
                  {s.redacted ? "▓▓▓▓▓" : s.value}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </section>

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0091ff]/40 to-transparent" />
      </div>

      <div className="relative z-10">
        {/* ── Overview ──────────────────────────────────────── */}
        {(p.problem || p.goals || p.myRole) && (
          <Sheet num={num()} tag="OVERVIEW" title="The brief." lead={p.problem}>
            {p.goals && p.goals.length > 0 && (
              <motion.div {...reveal} className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mb-12">
                {p.goals.map((g, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-[#0091ff] text-sm mt-1" style={{ fontFamily: MONO }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] text-[#0a1a2f] font-light leading-relaxed" style={{ fontFamily: SANS }}>
                      {g}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
            {p.myRole && (
              <motion.div {...reveal} className="cryo-glass px-8 py-8 max-w-3xl">
                <div className="text-[9px] tracking-[0.3em] text-[#0091ff] mb-3" style={{ fontFamily: MONO }}>
                  MY ROLE
                </div>
                {p.myRole.split("\n\n").map((para, i) => (
                  <p key={i} className="text-[15px] md:text-base text-[#43586f] font-light leading-relaxed mb-3 last:mb-0" style={{ fontFamily: SANS }}>
                    {para}
                  </p>
                ))}
              </motion.div>
            )}
          </Sheet>
        )}

        {/* ── Design ────────────────────────────────────────── */}
        {p.design && p.design.length > 0 && (
          <Sheet num={num()} tag="DESIGN" title="Drawings & architecture.">
            <Gallery slug={p.slug} items={p.design} tag="DESIGN" />
          </Sheet>
        )}

        {/* ── Analysis ──────────────────────────────────────── */}
        {p.analysis && p.analysis.length > 0 && (
          <Sheet num={num()} tag="ANALYSIS" title="Run the numbers.">
            <Gallery slug={p.slug} items={p.analysis} tag="ANALYSIS" />
          </Sheet>
        )}

        {/* ── Process ───────────────────────────────────────── */}
        {p.process && p.process.length > 0 && (
          <Sheet num={num()} tag="PROCESS" title="How it came together.">
            <div className="space-y-5">
              {p.process.map((step, i) => (
                <motion.div {...reveal} key={i} className="cryo-glass px-7 md:px-9 py-7">
                  <div className="text-[10px] tracking-[0.26em] text-[#0091ff] mb-3" style={{ fontFamily: MONO }}>
                    {step.title}
                  </div>
                  <p className="text-[15px] md:text-base text-[#43586f] font-light leading-relaxed" style={{ fontFamily: SANS }}>
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </Sheet>
        )}

        {/* ── Testing ───────────────────────────────────────── */}
        {p.tests && p.tests.length > 0 && (
          <Sheet num={num()} tag="MANUFACTURING & TEST" title="From the mill to the bench.">
            <Gallery slug={p.slug} items={p.tests} tag="TEST" />
          </Sheet>
        )}

        {/* ── Integration ───────────────────────────────────── */}
        {p.integration && p.integration.length > 0 && (
          <Sheet num={num()} tag="INTEGRATION & PROOF" title="Proven on hardware.">
            <Gallery slug={p.slug} items={p.integration} tag="PROOF" />
          </Sheet>
        )}

        {/* ── Experiments ───────────────────────────────────── */}
        {p.experiments && p.experiments.length > 0 && (
          <Sheet num={num()} tag="EXPERIMENTS" title="Six, in weightlessness.">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {p.experiments.map((e) => (
                <motion.div {...reveal} key={e.title} className="cryo-glass px-6 py-6 flex flex-col">
                  <h3 className="text-lg font-light text-[#0a1a2f] mb-2" style={{ fontFamily: SANS }}>
                    {e.title}
                  </h3>
                  <p className="text-sm text-[#43586f] font-light leading-relaxed flex-1" style={{ fontFamily: SANS }}>
                    {e.blurb}
                  </p>
                  {e.pdf && (
                    <a
                      href={`${BASE}/projects/${p.slug}/${e.pdf}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#0091ff] hover:gap-3 transition-all"
                      style={{ fontFamily: MONO }}
                    >
                      READ ↗
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </Sheet>
        )}

        {/* ── Phone app screens ─────────────────────────────── */}
        {p.appScreens && p.appScreens.length > 0 && (
          <Sheet num={num()} tag="APP" title="Controlled from a phone.">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl">
              {p.appScreens.map((m) => (
                <Frame key={m.file} slug={p.slug} file={m.file} caption={m.caption} tag="APP" contain />
              ))}
            </div>
          </Sheet>
        )}

        {/* ── Featured media ────────────────────────────────── */}
        {p.featured && (p.featured.video || p.featured.image) && (
          <Sheet num={num()} tag="IN THE FIELD" title="On the day.">
            <div className="grid md:grid-cols-2 gap-5">
              {p.featured.video && (
                <Frame slug={p.slug} file={p.featured.video.file} caption={p.featured.video.caption} tag="VIDEO" />
              )}
              {p.featured.image && (
                <Frame slug={p.slug} file={p.featured.image.file} caption={p.featured.image.caption} tag="PHOTO" />
              )}
            </div>
          </Sheet>
        )}

        {/* ── Failures / field notes ────────────────────────── */}
        {p.failures && (
          <Sheet num={num()} tag="FIELD NOTE · FAILURE" title="When it bored out." lead={p.failures.body}>
            {p.failures.images && p.failures.images.length > 0 && (
              <Gallery slug={p.slug} items={p.failures.images} tag="FAILURE" />
            )}
          </Sheet>
        )}

        {/* ── Extra media ───────────────────────────────────── */}
        {mediaImages.length > 1 && (
          <Sheet num={num()} tag="GALLERY">
            <Gallery slug={p.slug} items={mediaImages} />
          </Sheet>
        )}

        {/* ── Outcome ───────────────────────────────────────── */}
        {p.outcome && (
          <Sheet num={num()} tag="OUTCOME" title="Where it landed." lead={p.outcome} />
        )}

        {/* ── Next project ──────────────────────────────────── */}
        <section className="relative mx-auto max-w-6xl px-6 md:px-10 pb-36 pt-6">
          <motion.div {...reveal}>
            <Link href={`/prototype/projects/${next.slug}/`} className="block cryo-glass px-8 md:px-14 py-14 group">
              <div className="text-[11px] tracking-[0.32em] text-[#0091ff] mb-4" style={{ fontFamily: MONO }}>
                NEXT PROJECT →
              </div>
              <h3 className="text-3xl md:text-5xl font-light text-[#0a1a2f] tracking-tight group-hover:text-[#0091ff] transition-colors" style={{ fontFamily: SANS }}>
                {next.title}
              </h3>
            </Link>
          </motion.div>
        </section>
      </div>
    </CryoChrome>
  );
}
