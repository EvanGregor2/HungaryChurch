import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { getShellDict } from "@/data/shellHelper";
import HomePage from "@/app/[lang]/page";

export default function RootHungarianHomePage() {
  const dict = getShellDict("hu");
  return (
    <SiteShell lang="hu" dict={dict}>
      <HomePage params={Promise.resolve({ lang: "hu" })} />
    </SiteShell>
  );
}
