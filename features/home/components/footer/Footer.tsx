import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { SITE } from "@/config/site";
import { useFooterColumns } from "../../hooks/useLayoutContent";
import { FooterColumnList } from "./FooterColumn";

export function Footer() {
  const t = useTranslations("footer");
  const columns = useFooterColumns();

  return (
    <footer data-tone="navy" className="bg-navy-deep text-mist-dim">
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-10 px-5 pt-14 pb-7 sm:px-8">
        <div className="flex flex-col gap-4">
          <div className="self-start rounded-[14px] bg-ivory px-5 py-3.5">
            <Logo variant="horizontal" sizes="160px" className="block h-12 w-auto" />
          </div>
          <p className="font-mono text-[13px] text-gold">{t("tagline")}</p>
        </div>
        <FooterColumnList columns={columns} />
      </div>
      <div className="mx-auto max-w-page border-t border-navy-soft-2 px-5 pt-[18px] pb-7 text-[13px] sm:px-8">
        {t("copyright", { year: String(SITE.copyrightYear), name: SITE.name })}
      </div>
    </footer>
  );
}
