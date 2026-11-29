"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import type { SiteContent } from "@/data/siteContent";

const BKK_TIMETABLE_URL = "https://bkk.hu/menetrendek/";

function ContactFormsInner({
  brandSub,
  contact,
  forms,
}: {
  brandSub: string;
  contact: SiteContent["contact"];
  forms: SiteContent["forms"];
}) {
  const searchParams = useSearchParams();

  const [formTab, setFormTab] = useState<
    "stay" | "confession" | "spiritual" | "question"
  >("stay");
  const [submitted, setSubmitted] = useState(false);
  const [gdprConsent, setGdprConsent] = useState(false);
  const [notes, setNotes] = useState("");
  const [mapActive, setMapActive] = useState(false);

  useEffect(() => {
    const qTab = searchParams.get("tab");
    const qSub = searchParams.get("subject");
    if (
      qTab === "stay" ||
      qTab === "confession" ||
      qTab === "spiritual" ||
      qTab === "question"
    ) {
      setFormTab(qTab);
    }
    if (qSub) {
      setNotes(qSub);
    }
  }, [searchParams]);

  return (
    <div>
      <section className="relative overflow-hidden bg-imperial text-chalk border-b border-brass/30 pt-12 sm:pt-20 pb-14">
        <Image
          src="/images/orig-5972839.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0B]/95 via-[#0E0D0B]/80 to-[#0E0D0B]/65"
        />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brass-light font-semibold">
              {brandSub}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[0.015em] text-chalk leading-[1.08]">
              {contact.heading}
            </h1>
            <p className="border-l-2 border-brass pl-4 font-sans text-sm text-brass-light font-medium pt-1">
              {contact.gpsWarning}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-rule bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-10 font-sans">
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-oxblood font-semibold block">
                {contact.addressTitle}
              </span>
              {contact.addressLines.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "font-display text-xl text-ink"
                      : "text-sm text-umber"
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-oxblood font-semibold block">
                {contact.directorLabel}
              </span>
              <a
                href="tel:+36307491379"
                className="block font-display text-2xl text-ink hover:text-oxblood"
              >
                +36 30 749 1379
              </a>
              <a
                href="mailto:szentarnold@verbita.hu"
                className="block text-sm text-umber hover:text-ink underline underline-offset-4"
              >
                szentarnold@verbita.hu
              </a>
              <p className="text-xs text-umber pt-1">
                {contact.landlineLabel}:{" "}
                <a href="tel:+3614240347" className="hover:text-ink">
                  +36 1 424 0347
                </a>
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-oxblood font-semibold block">
                {contact.officeLabel}
              </span>
              <a
                href="tel:+36307265312"
                className="block font-display text-2xl text-ink hover:text-oxblood"
              >
                +36 30 726 5312
              </a>
              <a
                href="mailto:irodaszentarnold@gmail.com"
                className="block text-sm text-umber hover:text-ink underline underline-offset-4"
              >
                irodaszentarnold@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="register" className="py-20 lg:py-28 border-b border-rule">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-light text-ink leading-tight">
              {forms.heading}
            </h2>
            <p className="text-base text-umber leading-relaxed">
              {forms.notice}
            </p>

            <div className="border-t border-rule divide-y divide-rule font-sans">
              {(
                [
                  { id: "stay", label: forms.tabs.stay },
                  { id: "confession", label: forms.tabs.confession },
                  { id: "spiritual", label: forms.tabs.spiritual },
                  { id: "question", label: forms.tabs.question },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFormTab(tab.id);
                    setSubmitted(false);
                  }}
                  className={`w-full py-3.5 text-left text-xs uppercase tracking-[0.16em] flex items-center justify-between transition-all ${
                    formTab === tab.id
                      ? "border-l-2 border-oxblood bg-chalk pl-4 pr-2 text-oxblood font-bold"
                      : "text-umber hover:text-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span>{formTab === tab.id ? "→" : ""}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 monograph-sheet border-t-2 border-t-oxblood p-7 sm:p-12 font-sans">
            {submitted ? (
              <div className="py-12 space-y-4">
                <h3 className="font-display text-3xl text-imperial">
                  {forms.fields.successTitle}
                </h3>
                <p className="text-sm text-umber max-w-xl leading-relaxed">
                  {forms.fields.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 border border-ink px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-ink hover:text-chalk transition-colors"
                >
                  {forms.fields.resetBtn}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-8"
              >
                <p className="text-xs text-umber border-b border-rule pb-4">
                  {forms.demoDisclaimer}
                </p>

                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="cf-name"
                      className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                    >
                      {forms.fields.name}
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      required
                      className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cf-email"
                      className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                    >
                      {forms.fields.email}
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      required
                      className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cf-phone"
                      className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                    >
                      {forms.fields.phone}
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      required
                      className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                    />
                  </div>
                </div>

                {formTab === "stay" && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="cf-prog"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.programType}
                        </label>
                        <select
                          id="cf-prog"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        >
                          {forms.fields.programOptions.map((opt, idx) => (
                            <option key={idx} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="cf-guests"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.guests}
                        </label>
                        <input
                          id="cf-guests"
                          type="number"
                          min={1}
                          max={100}
                          defaultValue={1}
                          required
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="cf-arr"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.arrival}
                        </label>
                        <input
                          id="cf-arr"
                          type="date"
                          required
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cf-dep"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.departure}
                        </label>
                        <input
                          id="cf-dep"
                          type="date"
                          required
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="cf-rooms"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.rooms}
                        </label>
                        <input
                          id="cf-rooms"
                          type="text"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cf-meals"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.meals}
                        </label>
                        <input
                          id="cf-meals"
                          type="text"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink focus:outline-none focus:border-oxblood"
                        />
                      </div>
                    </div>
                  </>
                )}

                {formTab === "confession" && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="cf-priest"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.confessor}
                        </label>
                        <select
                          id="cf-priest"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                        >
                          {forms.fields.confessors.map((c, idx) => (
                            <option key={idx} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="cf-lang"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.language}
                        </label>
                        <select
                          id="cf-lang"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                        >
                          {forms.fields.languages.map((lg, idx) => (
                            <option key={idx} value={lg}>
                              {lg}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-6">
                      <div>
                        <label
                          htmlFor="cf-cs1"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.slot1}
                        </label>
                        <input
                          id="cf-cs1"
                          type="text"
                          required
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cf-cs2"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.slot2}
                        </label>
                        <input
                          id="cf-cs2"
                          type="text"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cf-cs3"
                          className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                        >
                          {forms.fields.slot3}
                        </label>
                        <input
                          id="cf-cs3"
                          type="text"
                          className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                        />
                      </div>
                    </div>
                  </>
                )}

                {formTab === "spiritual" && (
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="cf-ss1"
                        className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                      >
                        {forms.fields.slot1}
                      </label>
                      <input
                        id="cf-ss1"
                        type="text"
                        required
                        className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cf-ss2"
                        className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                      >
                        {forms.fields.slot2}
                      </label>
                      <input
                        id="cf-ss2"
                        type="text"
                        className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cf-ss3"
                        className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                      >
                        {forms.fields.slot3}
                      </label>
                      <input
                        id="cf-ss3"
                        type="text"
                        className="w-full border-b border-rule bg-transparent py-2 text-sm text-ink"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="cf-msg"
                    className="block text-[11px] uppercase tracking-[0.14em] text-umber font-semibold mb-2"
                  >
                    {forms.fields.message}
                  </label>
                  <textarea
                    id="cf-msg"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full border border-rule bg-linen/50 p-3 text-sm text-ink focus:outline-none focus:border-oxblood"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="cf-gdpr"
                    type="checkbox"
                    required
                    checked={gdprConsent}
                    onChange={(e) => setGdprConsent(e.target.checked)}
                    className="mt-1 accent-imperial w-4 h-4"
                  />
                  <label htmlFor="cf-gdpr" className="text-xs text-umber">
                    {forms.fields.gdprConsent}{" "}
                    <a
                      href="/docs/adatkezelesi-tajekoztato.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-oxblood underline font-semibold"
                    >
                      {forms.fields.gdprLinkText}
                    </a>
                    . *
                  </label>
                </div>

                <button
                  type="submit"
                  className="bg-imperial hover:bg-oxblood text-chalk text-xs uppercase tracking-[0.18em] font-semibold px-9 py-4 transition-colors"
                >
                  {formTab === "confession"
                    ? forms.fields.submitConfession
                    : formTab === "spiritual"
                    ? forms.fields.submitSpiritual
                    : formTab === "question"
                    ? forms.fields.submitQuestion
                    : forms.fields.submitStay}{" "}
                  →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-chalk">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
              <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
                {contact.transitHeading}
              </h2>
              <a
                href={BKK_TIMETABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-[0.15em] font-semibold text-oxblood editorial-link"
              >
                {contact.bkkTimetableLabel} ↗
              </a>
            </div>

            <p className="border-l-2 border-oxblood pl-4 font-sans text-sm text-ink">
              {contact.bus150Warning}
            </p>

            <div className="divide-y divide-rule border-y border-rule">
              {contact.routes.map((rt, idx) => (
                <div key={idx} className="py-5 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-normal text-ink">
                      {rt.station}
                    </h3>
                    <a
                      href={BKK_TIMETABLE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-xs text-oxblood hover:underline shrink-0"
                    >
                      BKK ↗
                    </a>
                  </div>
                  <div className="space-y-1.5 font-sans text-sm text-umber">
                    {rt.paths.map((p, pIdx) => (
                      <div key={pIdx}>
                        {p.map((ln, lIdx) => (
                          <p key={lIdx}>{ln}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 font-sans">
            <div className="space-y-3">
              <div className="h-80 border border-rule bg-linen flex items-center justify-center overflow-hidden">
                {mapActive ? (
                  <iframe
                    title="Názáret Missziósház és Szent Arnold Lelkigyakorlatos Ház"
                    src="https://www.google.com/maps?q=N%C3%A1z%C3%A1ret+Misszi%C3%B3sh%C3%A1z+%C3%A9s+Szent+Arnold+Lelkigyakorlatos+H%C3%A1z,+Budapest,+Bajcsy-Zsilinszky+u.+3-5,+1223&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-8 text-center space-y-4 max-w-sm">
                    <h3 className="font-display text-2xl text-ink">
                      {contact.loadMapTitle}
                    </h3>
                    <p className="text-xs text-umber leading-relaxed">
                      {contact.loadMapDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMapActive(true)}
                      className="bg-ink hover:bg-oxblood text-chalk text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3 transition-colors"
                    >
                      {contact.loadMapBtn}
                    </button>
                  </div>
                )}
              </div>

              <a
                href="https://maps.app.goo.gl/6U1q57qX1sYvevbK9"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.16em] font-semibold text-oxblood editorial-link"
              >
                {contact.openMaps} ↗
              </a>
            </div>

            <div className="pt-6 border-t border-rule space-y-4">
              <span className="text-[11px] uppercase tracking-[0.18em] text-umber font-semibold block">
                {contact.partnersHeading}
              </span>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="http://www.szentimre.verbita.hu/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/partner-szentimre.png"
                    alt="Szent Imre"
                    width={458}
                    height={172}
                    className="h-9 w-auto object-contain"
                    style={{ width: "auto" }}
                  />
                </a>
                <a
                  href="https://elza.szerzetesek.hu/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/partner-elza.png"
                    alt="ELZA"
                    width={183}
                    height={49}
                    className="h-9 w-auto object-contain"
                    style={{ width: "auto" }}
                  />
                </a>
                <a
                  href="https://bizdramagad.hu/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/partner-bizdramagad.png"
                    alt="Bízd Rá Magad"
                    width={206}
                    height={41}
                    className="h-8 w-auto object-contain"
                    style={{ width: "auto" }}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactClient({
  brandSub,
  contact,
  forms,
}: {
  brandSub: string;
  contact: SiteContent["contact"];
  forms: SiteContent["forms"];
}) {
  return (
    <Suspense fallback={<div className="py-20 text-center">...</div>}>
      <ContactFormsInner brandSub={brandSub} contact={contact} forms={forms} />
    </Suspense>
  );
}
