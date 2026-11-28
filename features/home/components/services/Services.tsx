import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { useServices } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { ServiceCardList } from "./ServiceCard";

export function Services() {
  const copy = useSectionCopy("services");
  const services = useServices();

  return (
    <Section id={SECTION_IDS.services}>
      <SectionHeading {...copy} />
      <ServiceCardList items={services} />
    </Section>
  );
}
