import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang } from "@/data/languages";
import { HouseClient } from "@/components/HouseClient";

export default async function HousePage({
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
    <HouseClient
      l={l}
      spaces={t.spaces}
      brandSub={t.meta.brandSub}
      programsHeading={t.programs.heading}
      navPrograms={t.nav.programs}
      navReserve={t.nav.reserve}
    />
  );
}
