import React from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { RetreatsClient } from "@/components/RetreatsClient";

export default async function RetreatsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  return (
    <RetreatsClient
      l={l}
      orderName={t.meta.orderName}
      programs={t.programs}
      silenceInterlude={t.silenceInterlude}
      schedule={t.scheduleAndReflection}
    />
  );
}
