import React from "react";
import { SiteShell } from "@/components/SiteShell";
import HomePage from "@/app/[lang]/page";

export default function RootHungarianHomePage() {
  return (
    <SiteShell lang="hu">
      <HomePage params={Promise.resolve({ lang: "hu" })} />
    </SiteShell>
  );
}
