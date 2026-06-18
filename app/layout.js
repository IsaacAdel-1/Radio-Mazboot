import "./globals.css";
import { Cairo, Tajawal } from "next/font/google";
import Background from "@/components/Background";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";
import { siteConfig, absoluteUrl } from "@/lib/site";
import { socials, platforms } from "@/lib/content";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "راديو مظبوط | Radio Mazboot — استمع للبرامج والأغاني أونلاين",
    template: "%s | راديو مظبوط",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "music",
  alternates: { canonical: "/" },
  icons: {
    icon: "/radio-Mazboot-logo.png",
    shortcut: "/radio-Mazboot-logo.png",
    apple: "/radio-Mazboot-logo.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "راديو مظبوط | Radio Mazboot",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "راديو مظبوط — Radio Mazboot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "راديو مظبوط | Radio Mazboot",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

/* بيانات منظّمة (JSON-LD) — تساعد جوجل يفهم إن "راديو مظبوط" براند ويربط حساباته */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.nameEn,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.ogImage),
    description: siteConfig.description,
    sameAs: [
      ...socials.map((s) => s.href),
      ...platforms.map((p) => p.href),
    ].filter((h) => h && h.startsWith("http")),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.nameEn,
    url: siteConfig.url,
    inLanguage: "ar",
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        {/* لو الجافاسكربت معطّل، نخلي كل المحتوى ظاهر بدل ما يفضل مخفي */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Background />
        <CursorGlow />
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
        <Reveal />
      </body>
    </html>
  );
}
