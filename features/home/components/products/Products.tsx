import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "../../data/sections";
import { useProducts } from "../../hooks/useListContent";
import { useSectionCopy } from "../../hooks/useSectionCopy";
import { ProductCardList } from "./ProductCard";

export function Products() {
  const copy = useSectionCopy("products");
  const products = useProducts();

  return (
    <Section id={SECTION_IDS.products}>
      <SectionHeading {...copy} />
      <ProductCardList items={products} />
    </Section>
  );
}
