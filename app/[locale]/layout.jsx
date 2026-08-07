import { Outfit, Noto_Sans_Arabic } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/[locale]/StoreProvider";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "VMP-store. - Shop smarter",
  description: "VMP-store. - Shop smarter",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const isRtl = locale === "ar";

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"}>
      <body
        className={`${isRtl ? notoSansArabic.className : outfit.className} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            <Toaster />
            {children}
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
