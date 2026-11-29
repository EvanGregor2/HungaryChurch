import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang } from "@/data/languages";
import { ContactClient } from "@/components/ContactClient";

export default async function ContactPage({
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
    <ContactClient
      brandSub={t.meta.brandSub}
      contact={t.contact}
      forms={t.forms}
    />
  );
}
