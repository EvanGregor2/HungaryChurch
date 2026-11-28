"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import type { SiteContent, Language } from "@/data/siteContent";

export function RatesClient({
  l,
  pricing,
}: {
  l: Language;
  pricing: SiteContent["pricing"];
}) {
  const [currency, setCurrency] = useState<"HUF" | "EUR">(
    pricing.currencyDefault
  );

  useEffect(() => {
    setCurrency(pricing.currencyDefault);
  }, [pricing.currencyDefault]);

  const [adultsDouble, setAdultsDouble] = useState(2);
  const [adultsSingle, setAdultsSingle] = useState(0);
  const [students, setStudents] = useState(0);
  const [child13_18, setChild13_18] = useState(0);
  const [child6_12, setChild6_12] = useState(0);
  const [nights, setNights] = useState(2);
  const [breakfast, setBreakfast] = useState(true);
  const [lunch, setLunch] = useState(false);
  const [dinner, setDinner] = useState(true);
  const [hall, setHall] = useState<"none" | "large" | "small">("none");
  const [hallHours, setHallHours] = useState(4);

  const estimate = useMemo(() => {
    const people =
      adultsDouble + adultsSingle + students + child13_18 + child6_12;
    const days = nights > 0 ? nights : 1;

    if (currency === "HUF") {
      const lodging =
        nights > 0
          ? nights *
            (adultsDouble * 10650 +
              adultsSingle * 12650 +
              students * 8000 +
              child13_18 * 7000 +
              child6_12 * 6000)
          : 0;
      const meals =
        people *
        days *
        ((breakfast ? 2200 : 0) + (lunch ? 3200 : 0) + (dinner ? 3200 : 0));
      const hallFee =
        nights === 0 && hall !== "none"
          ? hallHours *
            (hall === "large"
              ? hallHours >= 4
                ? 5500
                : 6000
              : hallHours >= 4
              ? 3500
              : 4500)
          : 0;
      const sum = lodging + meals + hallFee;
      return {
        people,
        lodgingText:
          lodging.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft",
        mealsText:
          meals.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft",
        text: sum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft",
      };
    } else {
      const lodgingEur =
        nights > 0
          ? nights *
            (adultsDouble * 32 +
              adultsSingle * 37 +
              students * 20 +
              child13_18 * 18 +
              child6_12 * 16)
          : 0;
      const mealsEur =
        people *
        days *
        ((breakfast ? 10 : 0) + (lunch ? 12 : 0) + (dinner ? 12 : 0));
      const sumEur = lodgingEur + mealsEur;
      return {
        people,
        lodgingText: `€${lodgingEur}`,
        mealsText: `€${mealsEur}`,
        text: `€${sumEur}`,
      };
    }
  }, [
    currency,
    adultsDouble,
    adultsSingle,
    students,
    child13_18,
    child6_12,
    nights,
    breakfast,
    lunch,
    dinner,
    hall,
    hallHours,
  ]);

  const estimateQuery = `?tab=stay&subject=${encodeURIComponent(
    `${estimate.people} pax, ${nights} nights — ${estimate.text}`
  )}#register`;

  return (
    <div>
      <section className="pt-12 sm:pt-20 pb-14 border-b border-rule bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brick font-semibold">
              {pricing.effectiveDate}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-ink leading-[1.04]">
              {pricing.heading}
            </h1>
            <p className="text-[19px] text-umber leading-relaxed pt-1">
              {pricing.intro}
            </p>
          </div>

          <div className="space-y-2 font-sans shrink-0">
            <div className="inline-flex border border-ink">
              <button
                type="button"
                onClick={() => setCurrency("HUF")}
                className={`px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                  currency === "HUF"
                    ? "bg-ink text-chalk"
                    : "bg-transparent text-ink hover:bg-sand"
                }`}
              >
                HUF (Ft)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                  currency === "EUR"
                    ? "bg-ink text-chalk"
                    : "bg-transparent text-ink hover:bg-sand"
                }`}
              >
                EUR (€)
              </button>
            </div>
            <p className="text-[11px] text-umber">
              {pricing.currencyToggleNote}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-14">
            {currency === "HUF" ? (
              <>
                <div>
                  <h2 className="font-display text-3xl font-light text-ink border-b border-ink pb-3 mb-6">
                    {pricing.huf.accommodationTitle}
                  </h2>
                  <div className="space-y-5">
                    {pricing.huf.accommodation.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[18px] text-ink">
                            {item.label}
                          </span>
                          <span className="hidden sm:block flex-1 min-w-[24px] leader-dots mx-3 h-4" />
                          <span className="font-display text-xl font-normal text-cypress whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-umber mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-3xl font-light text-ink border-b border-ink pb-3 mb-6">
                    {pricing.huf.mealsTitle}
                  </h2>
                  <div className="space-y-5">
                    {pricing.huf.meals.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[18px] text-ink">
                            {item.label}
                          </span>
                          <span className="hidden sm:block flex-1 min-w-[24px] leader-dots mx-3 h-4" />
                          <span className="font-display text-xl font-normal text-cypress whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-umber mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-3xl font-light text-ink border-b border-ink pb-3 mb-6">
                    {pricing.huf.hallsTitle}
                  </h2>
                  <div className="space-y-5">
                    {pricing.huf.halls.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[18px] text-ink">
                            {item.label}
                          </span>
                          <span className="hidden sm:block flex-1 min-w-[24px] leader-dots mx-3 h-4" />
                          <span className="font-display text-xl font-normal text-cypress whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-umber mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 border-l-2 border-brick pl-4 font-sans text-sm text-brick font-medium">
                    {pricing.huf.hallsWaiver}
                  </p>
                  <p className="mt-3 font-sans text-xs text-umber leading-relaxed">
                    {pricing.huf.discountsNote}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 className="font-display text-3xl font-light text-ink border-b border-ink pb-3 mb-6">
                    {pricing.eur.accommodationTitle}
                  </h2>
                  <div className="space-y-5">
                    {pricing.eur.accommodation.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[18px] text-ink">
                            {item.label}
                          </span>
                          <span className="hidden sm:block flex-1 min-w-[24px] leader-dots mx-3 h-4" />
                          <span className="font-display text-xl font-normal text-cypress whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-umber mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-3xl font-light text-ink border-b border-ink pb-3 mb-6">
                    {pricing.eur.mealsTitle}
                  </h2>
                  <div className="space-y-5">
                    {pricing.eur.meals.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[18px] text-ink">
                            {item.label}
                          </span>
                          <span className="hidden sm:block flex-1 min-w-[24px] leader-dots mx-3 h-4" />
                          <span className="font-display text-xl font-normal text-cypress whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-umber mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 border-l-2 border-brick pl-4 font-sans text-sm text-umber">
                    {pricing.eur.missionSupportNote}
                  </p>
                </div>
              </>
            )}
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-chalk border border-rule p-7 sm:p-10 space-y-6 font-sans">
            <div className="border-b border-rule pb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-light text-ink">
                {pricing.calculator.heading}
              </h2>
              <p className="text-xs text-umber mt-1">
                {pricing.calculator.subtitle}
              </p>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {[
                {
                  label: pricing.calculator.adultsDouble,
                  val: adultsDouble,
                  set: setAdultsDouble,
                },
                {
                  label: pricing.calculator.adultsSingle,
                  val: adultsSingle,
                  set: setAdultsSingle,
                },
                {
                  label: pricing.calculator.students,
                  val: students,
                  set: setStudents,
                },
                {
                  label: pricing.calculator.children13_18,
                  val: child13_18,
                  set: setChild13_18,
                },
                {
                  label: pricing.calculator.children6_12,
                  val: child6_12,
                  set: setChild6_12,
                },
              ].map((row, i) => (
                <div
                  key={i}
                  className="py-2.5 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-ink">{row.label}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => row.set(Math.max(0, row.val - 1))}
                      className="w-7 h-7 border border-rule hover:border-ink text-sm"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">
                      {row.val}
                    </span>
                    <button
                      type="button"
                      onClick={() => row.set(Math.min(65, row.val + 1))}
                      className="w-7 h-7 border border-rule hover:border-ink text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 py-2 border-b border-rule text-sm">
              <span className="font-medium text-ink">
                {pricing.calculator.nightsLabel}
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setNights(Math.max(0, nights - 1))}
                  className="w-7 h-7 border border-rule hover:border-ink"
                >
                  −
                </button>
                <span className="w-6 text-center font-display text-lg">
                  {nights}
                </span>
                <button
                  type="button"
                  onClick={() => setNights(Math.min(30, nights + 1))}
                  className="w-7 h-7 border border-rule hover:border-ink"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <span className="block text-[11px] uppercase tracking-[0.15em] text-umber font-semibold mb-2">
                {pricing.calculator.mealsHeading}
              </span>
              <div className="flex flex-wrap gap-4 text-sm">
                {[
                  {
                    checked: breakfast,
                    set: setBreakfast,
                    label: pricing.calculator.breakfast,
                  },
                  {
                    checked: lunch,
                    set: setLunch,
                    label: pricing.calculator.lunch,
                  },
                  {
                    checked: dinner,
                    set: setDinner,
                    label: pricing.calculator.dinner,
                  },
                ].map((m, idx) => (
                  <label
                    key={idx}
                    className="inline-flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={m.checked}
                      onChange={(e) => m.set(e.target.checked)}
                      className="accent-cypress"
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {currency === "HUF" && (
              <div className="space-y-2">
                <label
                  htmlFor="rate-hall"
                  className="block text-[11px] uppercase tracking-[0.15em] text-umber font-semibold"
                >
                  {pricing.calculator.hallHeading}
                </label>
                <select
                  id="rate-hall"
                  value={hall}
                  onChange={(e) => setHall(e.target.value as typeof hall)}
                  className="w-full border border-rule bg-linen px-3 py-2.5 text-sm"
                >
                  <option value="none">{pricing.calculator.hallNone}</option>
                  <option value="large">{pricing.calculator.hallLarge}</option>
                  <option value="small">{pricing.calculator.hallSmall}</option>
                </select>

                {hall !== "none" && nights === 0 && (
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span>{pricing.calculator.hallHours}:</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setHallHours(Math.max(1, hallHours - 1))}
                        className="w-6 h-6 border border-rule"
                      >
                        −
                      </button>
                      <span>{hallHours}h</span>
                      <button
                        type="button"
                        onClick={() => setHallHours(Math.min(12, hallHours + 1))}
                        className="w-6 h-6 border border-rule"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                {hall !== "none" && nights > 0 && (
                  <p className="text-xs text-cypress font-medium">
                    {pricing.calculator.freeHallMessage}
                  </p>
                )}
              </div>
            )}

            <div className="pt-5 border-t border-ink space-y-3">
              <div className="space-y-1 text-xs text-umber font-mono">
                <div className="flex justify-between">
                  <span>{pricing.huf.accommodationTitle.toUpperCase()}:</span>
                  <span>{estimate.lodgingText}</span>
                </div>
                <div className="flex justify-between">
                  <span>{pricing.huf.mealsTitle.toUpperCase()}:</span>
                  <span>{estimate.mealsText}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between pt-2 border-t border-rule">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold">
                  {pricing.calculator.estimatedTotal} ({estimate.people})
                </span>
                <span className="font-display text-3xl text-brick">
                  {estimate.text}
                </span>
              </div>
              <p className="text-[11px] text-umber">
                {pricing.calculator.taxNote}
              </p>
              <Link
                href={`/${l}/contact${estimateQuery}`}
                className="block w-full text-center bg-cypress hover:bg-brick text-chalk text-xs uppercase tracking-[0.16em] font-semibold py-4 transition-colors"
              >
                {pricing.calculator.transferBtn} →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
