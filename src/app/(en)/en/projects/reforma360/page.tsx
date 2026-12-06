import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study-page";
import { buildPageMetadata } from "@/components/root-document";
import { SubpageShell } from "@/components/subpage-shell";
import { getContent } from "@/content";
import { reforma360 } from "@/content/case-studies/reforma360";
import { repos } from "@/content/shared";

const study = reforma360.en;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getContent("en");
  return buildPageMetadata({
    ...study.meta,
    path: study.href,
    languages: { pt: study.alternateHref, en: study.href },
    locale: meta.ogLocale,
  });
}

export default async function Reforma360Page() {
  const content = await getContent("en");
  return (
    <SubpageShell content={content} alternateHref={study.alternateHref}>
      <CaseStudyPage study={study} repoHref={repos.reforma360} />
    </SubpageShell>
  );
}
