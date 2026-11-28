import { Contact } from "./components/contact/Contact";
import { Engagement } from "./components/engagement/Engagement";
import { Faq } from "./components/faq/Faq";
import { Footer } from "./components/footer/Footer";
import { Header } from "./components/header/Header";
import { MAIN_CONTENT_ID, SkipLink } from "./components/header/SkipLink";
import { isSectionVisible } from "./data/visibility";
import { Hero } from "./components/hero/Hero";
import { Process } from "./components/process/Process";
import { Products } from "./components/products/Products";
import { SelectedWork } from "./components/work/SelectedWork";
import { Services } from "./components/services/Services";
import { WhyMihawk } from "./components/why/WhyMihawk";

/** Homepage: one section component per block, in design order (Concept 6). Hidden sections are listed in data/visibility.ts. */
export function HomePage() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id={MAIN_CONTENT_ID}>
        <Hero />
        <Services />
        <WhyMihawk />
        {isSectionVisible("products") && <Products />}
        {isSectionVisible("work") && <SelectedWork />}
        <Process />
        <Engagement />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
