import { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { SiteDataProvider } from "@/components/layout/SiteDataProvider";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";
import { BookingDrawer } from "@/components/booking/BookingDrawer";
import { fetchBootstrap } from "@/lib/api";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const DEFAULT_TITLE = "Halal Catering — Catering & Hospitality";
const DEFAULT_DESCRIPTION =
  "Certified Halal private dining, wedding banquets, and executive catering in Charleston & the Lowcountry.";

export async function generateMetadata(): Promise<Metadata> {
  const bootstrap = await fetchBootstrap();
  const brand = bootstrap?.site?.brand?.trim() || "Halal Catering";
  const metaTitle =
    bootstrap?.seo_defaults?.meta_title?.trim() || DEFAULT_TITLE;
  const description =
    bootstrap?.seo_defaults?.meta_description?.trim() || DEFAULT_DESCRIPTION;
  const keywordsRaw = bootstrap?.seo_defaults?.meta_keywords?.trim() || "";
  const keywords = keywordsRaw
    ? keywordsRaw
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;
  const faviconUrl = bootstrap?.site?.favicon_url?.trim() || undefined;
  const ogImageUrl = bootstrap?.seo_defaults?.og_image_url?.trim() || undefined;

  return {
    title: {
      default: metaTitle,
      template: `%s | ${brand}`,
    },
    description,
    keywords,
    icons: faviconUrl
      ? {
          icon: faviconUrl,
          apple: faviconUrl,
        }
      : undefined,
    openGraph: {
      title: metaTitle,
      description,
      ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
    },
  };
}

async function ShellWithBootstrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const bootstrap = await fetchBootstrap();

  return (
    <SiteDataProvider data={bootstrap}>
      <Suspense
        fallback={
          <div
            className="h-[116px] w-full border-b border-border/50 bg-bg/95"
            aria-hidden="true"
          />
        }
      >
        <Header />
      </Suspense>
      <MobileNav />
      <BookingDrawer />
      <main className="flex-1">{children}</main>
      <Footer />
    </SiteDataProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg text-ink antialiased">
        <ThemeProvider>
          <Suspense
            fallback={
              <div
                className="h-[116px] w-full border-b border-border/50 bg-bg/95"
                aria-hidden="true"
              />
            }
          >
            <ShellWithBootstrap>{children}</ShellWithBootstrap>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
