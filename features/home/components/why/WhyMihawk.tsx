import { Reveal } from "@/components/motion/Reveal";
import { GoldArcs } from "@/components/ui/GoldArcs";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { usePillars } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { LogoBadge } from "./LogoBadge";
import { PillarList } from "./Pillar";

export function WhyMihawk() {
  const copy = useSectionCopy("why");
  const pillars = usePillars();

  return (
    <Section
      id={SECTION_IDS.why}
      tone="navy"
      decoration={<GoldArcs variant="subtle" className="-start-50 -bottom-65 size-190" />}
    >
      <div className="flex flex-wrap items-center gap-16">
        <Reveal className="flex min-w-0 flex-[0_1_380px] justify-center">
          <LogoBadge />
        </Reveal>
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <SectionHeading {...copy} layout="flush" />
          <PillarList items={pillars} />
        </div>
      </div>
    </Section>
  );
}
