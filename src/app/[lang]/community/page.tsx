import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang } from "@/data/languages";
import { CommunityClient } from "@/components/CommunityClient";

export default async function CommunityPage({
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

  return <CommunityClient community={t.community} heritage={t.heritage} />;
}
