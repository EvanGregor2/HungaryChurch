"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { Reveal, HouseSectionDiagram } from "@/components/EditorialCraft";

export default function HousePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  const [activeFloorId, setActiveFloorId] = useState<string>("chapel");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const jumpToSpace = (id: string) => {
    setActiveFloorId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Architectural Header + Interactive Building Cross-Section */}
      <section className="pt-12 sm:pt-20 pb-16 border-b border-rule bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold">
                {t.meta.brandSub}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-ink leading-[1.04]">
                {t.spaces.heading}
              </h1>
              <p className="text-[19px] text-umber max-w-2xl leading-relaxed pt-1">
                {t.spaces.intro}
              </p>

              {/* Quick Space Index */}
              <div className="pt-6 flex flex-wrap gap-x-7 gap-y-2.5 font-sans text-xs uppercase tracking-[0.15em]">
                {t.spaces.items.map((sp, i) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => jumpToSpace(sp.id)}
                    className="text-ink/80 hover:text-brick transition-colors"
                  >
                    <span className="font-mono text-[10px] text-brick mr-1.5">
                      0{i + 1}
                    </span>
                    {sp.name}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140} className="lg:col-span-5">
              <HouseSectionDiagram
                activeId={activeFloorId}
                onSelect={jumpToSpace}
                lang={l}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Spatial Exhibition Chapters */}
      <div className="divide-y divide-rule">
        {t.spaces.items.map((space, index) => {
          const isPanoramic = space.id === "chapel" || space.id === "dining";
          const isEven = index % 2 === 0;

          return (
            <section
              key={space.id}
              id={space.id}
              onMouseEnter={() => setActiveFloorId(space.id)}
              className={`py-20 lg:py-32 ${isEven ? "bg-linen" : "bg-chalk"}`}
            >
              <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
                {isPanoramic ? (
                  <>
                    <Reveal className="grid lg:grid-cols-12 gap-8 items-end">
                      <div className="lg:col-span-6 space-y-2">
                        <span className="font-mono text-xs text-brick uppercase tracking-widest block">
                          0{index + 1} — {space.summary}
                        </span>
                        <h2 className="font-display text-3xl sm:text-5xl font-light text-ink">
                          {space.name}
                        </h2>
                      </div>
                      <div className="lg:col-span-6">
                        <p className="text-[18px] text-ink/85 leading-[1.75]">
                          {space.description}
                        </p>
                      </div>
                    </Reveal>

                    <Reveal variant="mask">
                      <button
                        type="button"
                        onClick={() => setLightbox(space.images[0])}
                        className="curtain-frame block w-full border border-rule bg-ink text-left"
                      >
                        <img
                          src={space.images[0]}
                          alt={space.name}
                          className="w-full h-auto object-contain"
                        />
                      </button>
                    </Reveal>

                    <Reveal className="grid lg:grid-cols-12 gap-10 items-start pt-2">
                      <div className="lg:col-span-5 space-y-3 font-sans">
                        {space.notes.map((n, nIdx) => (
                          <div
                            key={nIdx}
                            className="py-3 border-b border-rule/80 text-sm text-ink flex items-baseline gap-3"
                          >
                            <span className="text-brick">—</span>
                            <span>{n}</span>
                          </div>
                        ))}
                      </div>

                      {space.images.length > 1 && (
                        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                          {space.images.slice(1).map((img, subIdx) => (
                            <button
                              key={subIdx}
                              type="button"
                              onClick={() => setLightbox(img)}
                              className="curtain-frame border border-rule"
                            >
                              <img
                                src={img}
                                alt={`${space.name} ${subIdx + 2}`}
                                className="w-full aspect-[4/3] object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </Reveal>
                  </>
                ) : (
                  <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <Reveal
                      className={`lg:col-span-5 lg:sticky lg:top-28 space-y-6 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <span className="font-mono text-xs text-brick uppercase tracking-widest block">
                        0{index + 1} — {space.summary}
                      </span>
                      <h2 className="font-display text-3xl sm:text-5xl font-light text-ink leading-tight">
                        {space.name}
                      </h2>
                      <p className="text-[18px] text-ink/85 leading-[1.75]">
                        {space.description}
                      </p>

                      <div className="pt-4 space-y-2.5 font-sans">
                        {space.notes.map((n, nIdx) => (
                          <div
                            key={nIdx}
                            className="py-2.5 border-b border-rule/80 text-sm text-ink flex items-baseline gap-3"
                          >
                            <span className="text-brick">—</span>
                            <span>{n}</span>
                          </div>
                        ))}
                      </div>
                    </Reveal>

                    <Reveal
                      variant="mask"
                      delay={120}
                      className={`lg:col-span-7 grid sm:grid-cols-2 gap-6 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      {space.images.map((img, iIdx) => (
                        <button
                          key={iIdx}
                          type="button"
                          onClick={() => setLightbox(img)}
                          className={`curtain-frame border border-rule ${
                            iIdx === 0 && space.images.length !== 2
                              ? "sm:col-span-2"
                              : ""
                          }`}
                        >
                          <img
                            src={img}
                            alt={`${space.name} ${iIdx + 1}`}
                            className={`w-full ${
                              iIdx === 0 && space.images.length !== 2
                                ? "aspect-[16/10]"
                                : "aspect-[4/3]"
                            } object-cover`}
                          />
                        </button>
                      ))}
                    </Reveal>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Next Folio Transition */}
      <section className="py-20 bg-cypress text-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand/70">
              {l === "hu" ? "Következő fejezet" : l === "pl" ? "Następny rozdział" : "Next Chapter"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light mt-1">
              {t.programs.heading}
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 font-sans shrink-0">
            <Link
              href={`/${l}/retreats`}
              className="border border-white/40 hover:border-white px-6 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              {t.nav.programs} →
            </Link>
            <Link
              href={`/${l}/contact#register`}
              className="bg-brick hover:bg-brick-deep text-white px-7 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              {t.nav.reserve} →
            </Link>
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-6"
        >
          <div className="max-w-5xl w-full space-y-3 text-right">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="font-sans text-xs uppercase tracking-[0.2em] text-white/80 hover:text-white"
            >
              ✕ Close
            </button>
            <img
              src={lightbox}
              alt=""
              className="w-full max-h-[84vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
