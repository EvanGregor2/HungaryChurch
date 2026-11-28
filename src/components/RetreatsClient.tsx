"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteContent, Language } from "@/data/siteContent";
import { Reveal } from "@/components/EditorialCraft";

export function RetreatsClient({
  l,
  orderName,
  programs,
  silenceInterlude,
  schedule,
}: {
  l: Language;
  orderName: string;
  programs: SiteContent["programs"];
  silenceInterlude: SiteContent["silenceInterlude"];
  schedule: SiteContent["scheduleAndReflection"];
}) {
  const [filter, setFilter] = useState<
    "all" | "group" | "individual" | "locals" | "pilgrims"
  >("all");

  const visibleItems = useMemo(() => {
    if (filter === "all") return programs.items;
    return programs.items.filter((item) => item.category === filter);
  }, [filter, programs.items]);

  const filterTabs = [
    { id: "all", label: programs.tabs.all },
    { id: "individual", label: programs.tabs.individual },
    { id: "group", label: programs.tabs.group },
    { id: "pilgrims", label: programs.tabs.pilgrims },
    { id: "locals", label: programs.tabs.locals },
  ] as const;

  return (
    <div>
      <section className="pt-12 sm:pt-20 pb-14 border-b border-rule bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold">
                {orderName}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-ink leading-[1.04]">
                {programs.heading}
              </h1>
              <p className="text-[19px] text-umber max-w-2xl leading-relaxed pt-1">
                {programs.intro}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-2">
              <blockquote className="font-display italic text-2xl sm:text-[1.65rem] font-light text-ink leading-snug">
                {silenceInterlude.quote}
              </blockquote>
              <p className="font-sans text-xs uppercase tracking-[0.16em] text-brick">
                — {silenceInterlude.reference}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-4 border-t border-rule flex flex-wrap gap-6 sm:gap-9 font-sans text-xs uppercase tracking-[0.16em]">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`pb-3 relative transition-colors ${
                  filter === tab.id
                    ? "text-brick font-bold after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brick"
                    : "text-umber hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filter !== "all" && (
        <div className="bg-sand/50 border-b border-rule py-6">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <p className="text-[18px] italic text-ink max-w-3xl">
              {programs.categoryIntros[filter]}
            </p>
          </div>
        </div>
      )}

      <section className="divide-y divide-rule border-b border-rule">
        {visibleItems.map((prog, index) => {
          const formQuery = `?tab=${prog.actionType}&subject=${encodeURIComponent(
            prog.title
          )}#register`;
          const num = String(index + 1).padStart(2, "0");

          return (
            <article
              key={prog.id}
              className="group py-14 lg:py-20 hover:bg-chalk/70 transition-colors"
            >
              <Reveal className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-3 space-y-2">
                  <span className="font-mono text-xs text-brick block">
                    {num} / {programs.tabs[prog.category].toUpperCase()}
                  </span>
                  <p className="font-display italic text-lg text-umber leading-snug">
                    {prog.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <h2 className="font-display text-3xl sm:text-4xl font-light text-ink group-hover:text-brick transition-colors leading-tight">
                    {prog.title}
                  </h2>
                  <p className="text-[18px] text-ink/85 leading-[1.78]">
                    {prog.description}
                  </p>

                  <ul className="space-y-2 pt-2 font-sans text-sm text-ink/90">
                    {prog.details.map((d, idx) => (
                      <li key={idx} className="flex items-baseline gap-3">
                        <span className="text-brick">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 flex flex-wrap items-center gap-6 font-sans">
                    <Link
                      href={`/${l}/contact${formQuery}`}
                      className="bg-cypress hover:bg-brick text-chalk text-xs uppercase tracking-[0.16em] font-semibold px-6 py-3.5 transition-colors"
                    >
                      {prog.actionLabel} →
                    </Link>

                    {prog.externalLinks?.map((ext, i) => (
                      <a
                        key={i}
                        href={ext.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-[0.14em] font-semibold text-brick editorial-link"
                      >
                        <span>{ext.label}</span>
                        <span>↗</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="curtain-frame border border-rule max-w-xs lg:max-w-none relative aspect-[4/3]">
                    <Image
                      src={prog.image}
                      alt={prog.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, 320px"
                      quality={80}
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>

      <section className="py-20 lg:py-28 bg-sand/40">
        <Reveal className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
              {schedule.scheduleHeading}
            </h2>
            <p className="text-[17px] text-umber leading-relaxed">
              {schedule.scheduleNote}
            </p>
            <div className="p-7 bg-cypress text-chalk space-y-2.5 mt-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-sand/75">
                {schedule.recurringBox.label}
              </span>
              <h3 className="font-display text-2xl font-light">
                {schedule.recurringBox.title}
              </h3>
              <p className="font-sans text-xs text-linen/80 leading-relaxed">
                {schedule.recurringBox.desc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-sans text-xs uppercase tracking-[0.16em] text-umber font-semibold mb-4">
              {schedule.pastArchiveLabel}
            </p>
            <div className="border-t border-rule divide-y divide-rule">
              {schedule.events.map((ev, idx) => (
                <a
                  key={idx}
                  href={ev.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-baseline justify-between gap-4 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
                    <span className="font-sans text-xs uppercase tracking-[0.14em] text-brick font-semibold w-36 shrink-0">
                      {ev.date}
                    </span>
                    <span className="font-display text-xl text-ink group-hover:italic group-hover:text-brick transition-all">
                      {ev.title}
                    </span>
                  </div>
                  <span className="font-sans text-xs text-umber">↗</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
