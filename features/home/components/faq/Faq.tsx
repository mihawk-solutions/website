import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { useFaqItems } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { FaqItemList } from "./FaqItem";

export function Faq() {
  const copy = useSectionCopy("faq");
  const items = useFaqItems();

  return (
    <Section id={SECTION_IDS.faq} width="narrow">
      <SectionHeading {...copy} layout="center" />
      <FaqItemList items={items} />
    </Section>
  );
}
