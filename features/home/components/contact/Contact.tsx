import { Reveal } from "@/components/motion/Reveal";
import { GoldArcs } from "@/components/ui/GoldArcs";
import { Section } from "@/components/ui/Section";
import { WHATSAPP_URL } from "../../data/contact-details";
import { SECTION_IDS } from "../../data/sections";
import { useContactLines } from "../../hooks/useLayoutContent";
import { ContactForm } from "./ContactForm";
import { ContactIntro } from "./ContactIntro";

export function Contact() {
  const lines = useContactLines();

  return (
    <Section id={SECTION_IDS.contact} padding="bottom">
      <Reveal>
        <div
          data-tone="gold"
          className="relative flex flex-wrap gap-12 overflow-hidden rounded-[28px] bg-gold p-[clamp(2rem,5vw,4.5rem)] text-navy"
        >
          <GoldArcs variant="ink" className="-end-30 -top-40 size-140" />
          <ContactIntro whatsappUrl={WHATSAPP_URL} lines={lines} />
          <ContactForm />
        </div>
      </Reveal>
    </Section>
  );
}
