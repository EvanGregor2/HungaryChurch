"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteContent, Language } from "@/data/siteContent";
import { Reveal, HouseSectionDiagram } from "@/components/EditorialCraft";

export function HouseClient({
  l,
  spaces,
  brandSub,
  programsHeading,
  navPrograms,
  navReserve,
}: {
  l: Language;
  spaces: SiteContent["spaces"];
  brandSub: string;
  programsHeading: string;
  navPrograms: string;
  navReserve: string;
}) {
  const [activeFloorId, setActiveFloorId] = useState<string>("chapel");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const jumpToSpace = (id: string) => {
    setActiveFloorId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <section className="pt-12 sm:pt-20 pb-16 border-b border-rule bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold">
                {brandSub}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-ink leading-[1.04]">
                {spaces.heading}
              </h1>
              <p className="text-[19px] text-umber max-w-2xl leading-relaxed pt-1">
                {spaces.intro}
              </p>

              <div className="pt-6 flex flex-wrap gap-x-7 gap-y-2.5 font-sans text-xs uppercase tracking-[0.15em]">
                {spaces.items.map((sp, i) => (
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
            </div>

            <div className="lg:col-span-5">
              <HouseSectionDiagram
                activeId={activeFloorId}
                onSelect={jumpToSpace}
                lang={l}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="divide-y divide-rule">
        {spaces.items.map((space, index) => {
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
                        <Image
                          src={space.images[0]}
                          alt={space.name}
                          width={1100}
                          height={space.id === "chapel" ? 296 : 210}
                          sizes="100vw"
                          quality={82}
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
                              className="curtain-frame border border-rule relative aspect-[4/3]"
                            >
                              <Image
                                src={img}
                                alt={`${space.name} ${subIdx + 2}`}
                                fill
                                sizes="(min-width: 1024px) 28vw, 50vw"
                                quality={80}
                                className="object-cover"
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
                      delay={80}
                      className={`lg:col-span-7 grid sm:grid-cols-2 gap-6 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      {space.images.map((img, iIdx) => {
                        const isWide =
                          iIdx === 0 && space.images.length !== 2;
                        return (
                          <button
                            key={iIdx}
                            type="button"
                            onClick={() => setLightbox(img)}
                            className={`curtain-frame border border-rule relative ${
                              isWide
                                ? "sm:col-span-2 aspect-[16/10]"
                                : "aspect-[4/3]"
                            }`}
                          >
                            <Image
                              src={img}
                              alt={`${space.name} ${iIdx + 1}`}
                              fill
                              sizes={
                                isWide
                                  ? "(min-width: 1024px) 56vw, 100vw"
                                  : "(min-width: 1024px) 28vw, 50vw"
                              }
                              quality={80}
                              className="object-cover"
                            />
                          </button>
                        );
                      })}
                    </Reveal>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-20 bg-cypress text-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand/70">
              {l === "hu"
                ? "Következő fejezet"
                : l === "pl"
                ? "Następny rozdział"
                : "Next Chapter"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light mt-1">
              {programsHeading}
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 font-sans shrink-0">
            <Link
              href={`/${l}/retreats`}
              className="border border-white/40 hover:border-white px-6 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              {navPrograms} →
            </Link>
            <Link
              href={`/${l}/contact#register`}
              className="bg-brick hover:bg-brick-deep text-white px-7 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              {navReserve} →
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
