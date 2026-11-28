import React from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { RatesClient } from "@/components/RatesClient";

export default async function RatesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  return <RatesClient l={l} pricing={t.pricing} />;
}
