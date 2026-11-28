import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { useEngagementPlans } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { EngagementCardList } from "./EngagementCard";

export function Engagement() {
  const copy = useSectionCopy("engagement");
  const plans = useEngagementPlans();

  return (
    <Section id={SECTION_IDS.engagement} tone="navy">
      <SectionHeading {...copy} />
      <EngagementCardList items={plans} />
    </Section>
  );
}
