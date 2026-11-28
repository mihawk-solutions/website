import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LOGOS, THEME_COLOR } from "@/config/brand";
import { fontVariables } from "@/config/fonts";
import { SITE } from "@/config/site";
import { localeDirection, routing } from "@/services/i18n";
import type { LocaleCode } from "@/services/i18n";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as LocaleCode;
  const t = await getTranslations("metadata");
  const languages = Object.fromEntries(routing.locales.map((code) => [code, `/${code}`]));

  return {
    metadataBase: new URL(SITE.url),
    title: t("title"),
    description: t("description"),
    applicationName: SITE.name,
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      locale: SITE.ogLocales[locale],
      images: [
        {
          url: LOGOS.horizontal.src,
          width: LOGOS.horizontal.width,
          height: LOGOS.horizontal.height,
          alt: LOGOS.horizontal.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [LOGOS.horizontal.src],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": `/${routing.defaultLocale}` },
    },
  };
}

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = (await getLocale()) as LocaleCode;

  return (
    <html lang={locale} dir={localeDirection(locale)} className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ivory font-sans text-navy">
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
