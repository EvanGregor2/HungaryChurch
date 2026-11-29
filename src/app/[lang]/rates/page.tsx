import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang } from "@/data/languages";
import { RatesClient } from "@/components/RatesClient";

export default async function RatesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    notFound();
  }
  const l = lang;
  const t = SITE_CONTENT[l];

  return <RatesClient l={l} pricing={t.pricing} />;
}
