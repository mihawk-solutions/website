import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { useProcessSteps } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { ProcessStepList } from "./ProcessStep";

export function Process() {
  const copy = useSectionCopy("process");
  const steps = useProcessSteps();

  return (
    <Section id={SECTION_IDS.process}>
      <SectionHeading {...copy} />
      <ProcessStepList items={steps} />
    </Section>
  );
}
