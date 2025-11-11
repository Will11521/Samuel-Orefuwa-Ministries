import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { SiteNav } from "@/components/layout/site-nav";
import { Footer } from "@/components/layout/footer";
import { PageViewTracker } from "@/components/analytics/page-view-tracker";
import { Suspense } from "react";
import { ThemeProvider } from "@/components/theme/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Samuel Orefuwa Ministries Canada – Healing & Deliverance in Ottawa",
    template: `%s | Samuel Orefuwa Ministries Canada`,
  },
  description: "Samuel Orefuwa Ministries Canada – Healing & Deliverance in Ottawa.",
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Samuel Orefuwa Ministries Canada – Healing & Deliverance in Ottawa",
    description: "Samuel Orefuwa Ministries Canada – Healing & Deliverance in Ottawa.",
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#f5efe6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[var(--bg-base)]">
      <body className={`${inter.variable} ${playfair.variable} min-h-screen bg-[var(--bg-base)] text-body`}>
        <ThemeProvider>
          <SkipToContent />
          <Suspense fallback={null}>
            <PageViewTracker />
          </Suspense>
          <SiteNav />
          <main id="main" className="mx-auto max-w-6xl px-4 pb-16 pt-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
