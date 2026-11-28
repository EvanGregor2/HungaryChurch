"use client";

import React, { useState, use } from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { Reveal } from "@/components/EditorialCraft";

const ALL_MB_PHOTOS = Array.from(
  { length: 20 },
  (_, idx) => `/images/mb/mb-${idx + 1}.jpg`
);

export default function CommunityHeritagePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <div>
      {/* 1. MISSZIÓS BARÁTOK TALÁLKOZÓJA */}
      <section className="pt-12 sm:pt-20 pb-20 lg:pb-28 border-b border-rule">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl space-y-4 mb-16">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold">
              {t.community.timing}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-ink leading-[1.04]">
              {t.community.heading}
            </h1>
            <p className="text-[19px] text-umber leading-relaxed">
              {t.community.lead}
            </p>
          </Reveal>

          {/* 4-Stage Liturgical & Fellowship Rhythm */}
          <Reveal delay={100}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-y border-rule divide-y sm:divide-y-0 sm:divide-x divide-rule bg-chalk">
              {t.community.steps.map((step, idx) => (
                <div key={idx} className="p-7 sm:p-9 space-y-3">
                  <div className="flex items-center justify-between font-sans text-xs">
                    <span className="uppercase tracking-[0.18em] text-brick font-bold">
                      {step.time}
                    </span>
                    <span className="font-mono text-[10px] text-umber">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-light text-ink">
                    {step.title}
                  </h2>
                  <p className="font-sans text-sm text-umber leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Numbered Archival Contact Sheet (All 20 Photos with Previous/Next Lightbox) */}
          <Reveal delay={160} className="mt-20 space-y-6">
            <div className="flex items-baseline justify-between border-b border-rule pb-3 font-sans">
              <h2 className="text-xs uppercase tracking-[0.2em] text-umber font-semibold">
                {t.community.galleryLabel}
              </h2>
              <span className="font-mono text-xs text-brick">01 — 20</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6">
              {ALL_MB_PHOTOS.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left space-y-1.5 focus:outline-none"
                >
                  <div className="curtain-frame border border-rule">
                    <img
                      src={src}
                      alt={`${t.community.heading} ${idx + 1}`}
                      width={400}
                      height={300}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                  <span className="block font-mono text-[10px] text-umber group-hover:text-brick transition-colors">
                    ARCHIVE / {String(idx + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. FOUNDER & SVD MISSIONARY HERITAGE */}
      <section id="heritage" className="py-20 lg:py-32 bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <Reveal className="border-b border-rule pb-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold mb-2">
              Societas Verbi Divini • Steyl, 1875
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-ink">
              {t.heritage.heading}
            </h2>
          </Reveal>

          <Reveal className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-3 space-y-3">
              <img
                src="/images/st-arnold.jpg"
                alt={t.heritage.arnold.title}
                width={180}
                height={252}
                className="w-44 h-auto border border-rule"
              />
              <div>
                <h3 className="font-display text-2xl font-light text-ink">
                  {t.heritage.arnold.title}
                </h3>
                <p className="font-sans text-xs uppercase tracking-[0.16em] text-brick">
                  {t.heritage.arnold.years}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 max-w-3xl space-y-5 text-[19px] leading-[1.8] text-ink/90">
              <p className="drop-cap">{t.heritage.arnold.p1}</p>
              <p>{t.heritage.arnold.p2}</p>
              <p>{t.heritage.arnold.p3}</p>
            </div>
          </Reveal>

          <Reveal className="pt-16 border-t border-rule grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="curtain-frame border border-rule">
                <img
                  src="/images/orig-5972839.jpg"
                  alt={t.heritage.verbita.title}
                  className="w-full aspect-[3/2] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-3xl sm:text-4xl font-light text-ink">
                {t.heritage.verbita.title}
              </h3>
              <p className="text-[18px] leading-[1.78] text-ink/85">
                {t.heritage.verbita.p1}
              </p>
              <p className="text-[18px] leading-[1.78] text-ink/85">
                {t.heritage.verbita.p2}
              </p>

              <div className="pt-3 flex flex-wrap gap-6 font-sans text-xs uppercase tracking-[0.15em] font-semibold">
                {t.heritage.verbita.links.map((lk, idx) => (
                  <a
                    key={idx}
                    href={lk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brick editorial-link"
                  >
                    <span>{lk.label}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery Lightbox with Previous / Next Navigation */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full space-y-4"
          >
            <div className="flex items-center justify-between font-sans text-xs uppercase tracking-[0.2em] text-white/75">
              <span>
                {String(lightboxIdx + 1).padStart(2, "0")} / 20
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="hover:text-white"
              >
                ✕ Close
              </button>
            </div>

            <img
              src={ALL_MB_PHOTOS[lightboxIdx]}
              alt=""
              className="w-full max-h-[75vh] object-contain mx-auto border border-white/15"
            />

            <div className="flex justify-between font-sans text-xs uppercase tracking-[0.18em] text-white/80">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + 20) % 20)
                }
                className="border border-white/25 px-4 py-2 hover:border-white"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % 20)}
                className="border border-white/25 px-4 py-2 hover:border-white"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
