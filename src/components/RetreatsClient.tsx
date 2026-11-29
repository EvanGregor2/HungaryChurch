"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteContent, Language } from "@/data/siteContent";
import { Reveal } from "@/components/EditorialCraft";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;
const CONFESSION_LANGS = ["HU", "EN", "PL", "ID", "HI", "RO", "PT"] as const;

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
      <section className="relative overflow-hidden bg-imperial text-chalk border-b border-brass/30 pt-12 sm:pt-20 pb-14">
        <Image
          src="/images/sacred-cloister-silence.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0B]/95 via-[#0E0D0B]/80 to-[#0E0D0B]/65"
        />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-brass-light font-semibold">
                {orderName}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-[0.015em] text-chalk leading-[1.08]">
                {programs.heading}
              </h1>
              <p className="text-[19px] text-chalk/80 max-w-2xl leading-relaxed pt-1">
                {programs.intro}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-brass/35 lg:pl-10 space-y-2">
              <blockquote className="font-serif italic text-2xl sm:text-[1.65rem] font-light text-chalk leading-snug">
                {silenceInterlude.quote}
              </blockquote>
              <p className="font-sans text-xs uppercase tracking-[0.16em] text-brass-light">
                — {silenceInterlude.reference}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-4 border-t border-brass/25 flex flex-wrap gap-6 sm:gap-9 font-sans text-xs uppercase tracking-[0.16em]">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`pb-3 relative transition-colors ${
                  filter === tab.id
                    ? "text-brass-light font-bold after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brass"
                    : "text-chalk/70 hover:text-chalk"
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
          const num = ROMAN[index] ?? String(index + 1).padStart(2, "0");

          return (
            <article
              key={prog.id}
              className="group py-14 lg:py-20 hover:bg-chalk transition-colors"
            >
              <Reveal className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-3 space-y-2">
                  <span className="font-display text-xs text-oxblood tracking-[0.14em] block">
                    {num} · {programs.tabs[prog.category].toUpperCase()}
                  </span>
                  <p className="font-display italic text-lg text-umber leading-snug">
                    {prog.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <h2 className="font-display text-3xl sm:text-4xl font-light text-ink group-hover:text-oxblood transition-colors leading-tight">
                    {prog.title}
                  </h2>
                  <p className="text-[18px] text-ink/85 leading-[1.78]">
                    {prog.description}
                  </p>

                  <ul className="space-y-2 pt-2 font-sans text-sm text-ink/90">
                    {prog.details.map((d, idx) => (
                      <li key={idx} className="flex items-baseline gap-3">
                        <span className="text-oxblood">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 flex flex-wrap items-center gap-6 font-sans">
                    <Link
                      href={`/${l}/contact${formQuery}`}
                      className="bg-oxblood hover:bg-oxblood-deep border border-brass/40 text-chalk text-xs uppercase tracking-[0.16em] font-semibold px-6 py-3.5 transition-colors"
                    >
                      {prog.actionLabel} →
                    </Link>

                    {prog.externalLinks?.map((ext, i) => (
                      <a
                        key={i}
                        href={ext.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-[0.14em] font-semibold text-oxblood editorial-link"
                      >
                        <span>{ext.label}</span>
                        <span>↗</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="overflow-hidden roman-arch border border-brass/45 bg-sand p-1.5 shadow-sm max-w-xs lg:max-w-none">
                    <div className="roman-arch overflow-hidden relative aspect-[4/3.4] bg-imperial">
                      <Image
                        src={prog.image}
                        alt={prog.title}
                        fill
                        sizes="(min-width: 1024px) 22vw, 320px"
                        quality={80}
                        className={`object-cover ${
                          prog.image.includes("6635640")
                            ? "object-[50%_22%]"
                            : "object-center"
                        }`}
                      />
                    </div>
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
            <div className="p-7 bg-imperial border border-brass/30 text-chalk space-y-3 mt-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-brass-light">
                {schedule.recurringBox.label}
              </span>
              <h3 className="font-display text-2xl font-light text-chalk">
                {schedule.recurringBox.title}
              </h3>
              <p className="font-sans text-xs text-chalk/80 leading-relaxed">
                {schedule.recurringBox.desc}
              </p>
              <div className="pt-3 border-t border-brass/20 flex flex-wrap gap-1.5">
                {CONFESSION_LANGS.map((code) => (
                  <span
                    key={code}
                    className="border border-brass/35 bg-imperial-deep px-2 py-0.5 font-display text-[10px] tracking-[0.14em] text-brass-light"
                  >
                    {code}
                  </span>
                ))}
              </div>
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
                    <span className="font-sans text-xs uppercase tracking-[0.14em] text-oxblood font-semibold w-36 shrink-0">
                      {ev.date}
                    </span>
                    <span className="font-display text-xl text-ink group-hover:italic group-hover:text-oxblood transition-all">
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
