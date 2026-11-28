import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { WORK_CTA_HREF } from "../../data/work";
import { useCaseStudies } from "../../hooks/useLayoutContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { CaseStudyCardList } from "./CaseStudyCard";

export function SelectedWork() {
  const t = useTranslations("work");
  const copy = useSectionCopy("work");
  const caseStudies = useCaseStudies();

  return (
    <Section id={SECTION_IDS.work} tone="sand">
      <SectionHeading {...copy}>
        <a href={WORK_CTA_HREF} className="font-bold text-navy no-underline hover:text-gold-ink-deep">
          {t("cta")}
        </a>
      </SectionHeading>
      <CaseStudyCardList items={caseStudies} />
    </Section>
  );
}
