import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  const t = useTranslations("notFound");
  const locale = useLocale();

  return (
    <main className="mx-auto flex min-h-screen max-w-narrow flex-col items-start justify-center gap-5 px-5 sm:px-8">
      <p className="font-mono text-sm text-gold-ink">404</p>
      <h1 className="text-heading">{t("title")}</h1>
      <p className="text-lg leading-relaxed text-slate">{t("description")}</p>
      <ButtonLink href={`/${locale}`} variant="navy">
        {t("back")}
      </ButtonLink>
    </main>
  );
}
