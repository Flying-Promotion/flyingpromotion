import type { Metadata, Viewport } from "next";
import { Anybody, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const anybody = Anybody({
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anybody",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "campaign studio",
    "brand film production",
    "social media reels",
    "ad creative",
    "website design",
    "landing pages",
    "brand identity",
    "AI software development",
    "fractional CPO",
    "fractional CTO",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Flying Promotion. The campaign, and the site it lands on.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/og.png"],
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
  category: "marketing",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060806",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anybody.variable} ${schibsted.variable}`}>
      <body className="text-ink antialiased">{children}</body>
    </html>
  );
}
