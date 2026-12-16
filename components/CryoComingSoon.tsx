"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { type Project } from "@/data/projects";
import CryoChrome from "./CryoChrome";

const MONO = "var(--font-geist-mono)";
const SANS = "var(--font-space-grotesk)";

export default function CryoComingSoon({ project: p }: { project: Project }) {
  return (
    <CryoChrome watermark={p.title.split(" ")[0].toUpperCase()}>
      <section className="relative z-10 mx-auto max-w-4xl px-6 md:px-10 min-h-screen flex flex-col justify-center py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/prototype/#work"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-[#0091ff] mb-8 hover:gap-3 transition-all"
            style={{ fontFamily: MONO }}
          >
            ← ALL WORK
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tracking-[0.22em] text-[#6b7f96] mb-6" style={{ fontFamily: MONO }}>
            {p.period && <span>{p.period}</span>}
            <span className="flex items-center gap-1.5 text-[#0091ff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0091ff] animate-pulse" />
              IN PROGRESS
            </span>
          </div>

          <h1 className="text-[clamp(2.6rem,8vw,5.5rem)] font-light tracking-tight leading-[0.95] cryo-headline mb-8" style={{ fontFamily: SANS }}>
            {p.title}
          </h1>
          <p className="max-w-2xl text-xl md:text-2xl text-[#43586f] font-light leading-relaxed mb-12" style={{ fontFamily: SANS }}>
            {p.description}
          </p>

          <div className="cryo-glass inline-flex items-center gap-3 px-7 py-4">
            <span className="w-2 h-2 rounded-full bg-[#0091ff] animate-pulse" />
            <span className="text-[12px] tracking-[0.28em] text-[#0a1a2f]" style={{ fontFamily: MONO }}>
              FULL WRITE-UP UPDATING SOON
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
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
      </section>
    </CryoChrome>
  );
}
