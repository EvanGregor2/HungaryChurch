import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang } from "@/data/languages";
import { RetreatsClient } from "@/components/RetreatsClient";

export default async function RetreatsPage({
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
