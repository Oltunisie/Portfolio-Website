"use client";

import Link from "next/link";

const MONO = "var(--font-geist-mono)";

/* Shared Cryo Blueprint chrome: ice background, blueprint grid, cyan
   glow, corner crop marks, a giant ghost watermark, and the fixed top
   nav. Wraps every page of the prototype site so they feel like one
   continuous technical document. */
export default function CryoChrome({
  watermark,
  children,
}: {
  watermark: string;
  children: React.ReactNode;
}) {
  return (
    <div className="cryo">
      <div className="cryo-grid" aria-hidden />
      <div className="cryo-glow" aria-hidden />

      {/* Giant ghost watermark */}
      <div
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
        aria-hidden
      >
        <span className="cryo-watermark">{watermark}</span>
      </div>

      {/* Corner crop marks */}
      <div className="cryo-crop cryo-crop-tl" aria-hidden />
      <div className="cryo-crop cryo-crop-tr" aria-hidden />
      <div className="cryo-crop cryo-crop-bl" aria-hidden />
      <div className="cryo-crop cryo-crop-br" aria-hidden />

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-14 py-5">
        <Link href="/prototype/" className="flex items-center gap-3 group">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0091ff] shadow-[0_0_14px_#0091ff]" />
          <span
            className="text-[13px] tracking-[0.28em] text-[#0a1a2f] font-semibold group-hover:text-[#0091ff] transition-colors"
            style={{ fontFamily: MONO }}
          >
            OMAR LEMKECHER
          </span>
        </Link>

        <nav
          className="flex items-center gap-4 md:gap-7 text-[11px] tracking-[0.22em] text-[#3f5572]"
          style={{ fontFamily: MONO }}
        >
          <Link href="/prototype/#work" className="hidden sm:inline hover:text-[#0091ff] transition-colors">
            WORK
          </Link>
          <Link href="/prototype/#about" className="hidden sm:inline hover:text-[#0091ff] transition-colors">
            ABOUT
          </Link>
          <Link
            href="/prototype/#contact"
            className="px-4 py-1.5 rounded-full text-white bg-[#0091ff] shadow-[0_6px_20px_-6px_#0091ff] hover:bg-[#0a7fe0] transition-colors"
          >
            CONTACT
          </Link>
        </nav>
      </header>

      {children}

      {/* Prototype marker + link back to the live site for comparison */}
      <a
        href="/"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-3 py-2 rounded-full cryo-glass text-[10px] tracking-[0.2em] text-[#0a1a2f] hover:text-[#0091ff] transition-colors"
        style={{ fontFamily: MONO }}
        title="Go to the current live site"
      >
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0091ff]" />
        BETA · VIEW LIVE ↗
      </a>
    </div>
  );
}
