import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, PARENT_URL } from "@/lib/site";

const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Sora({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "STAT6 | Website Development, SEO and AI Marketing Agency",
    template: "%s | STAT6",
  },
  description:
    "STAT6 is a digital technology and growth partner for US businesses. Website development, web applications, SEO, GEO, Google Ads, Meta Ads and AI marketing built to generate qualified inquiries.",
  applicationName: "STAT6",
  openGraph: { siteName: "STAT6", locale: "en_US", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#fbfcf8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${body.variable} ${display.variable} ${geistMono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "STAT6",
              url: PARENT_URL,
              description:
                "STAT6 is a digital technology and growth agency offering website development, web applications, SEO, GEO, digital advertising, AI marketing and personal branding.",
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "STAT6",
              url: SITE_URL,
              inLanguage: "en-US",
            },
          ]}
        />
      </body>
    </html>
  );
}
