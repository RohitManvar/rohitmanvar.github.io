import { JsonLd } from "@/components/site/json-ld";
import { DATA } from "@/data/resume";
import { pageUrl, siteGraph } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Figtree as FontSans } from "next/font/google";
import "./globals.css";
import "./site.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const TITLE = `${DATA.name} | Software Developer, AI and Backend`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: TITLE,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  openGraph: {
    title: TITLE,
    description: DATA.description,
    url: pageUrl(),
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${DATA.name} — Portfolio`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Title, text and picture come from each page's own openGraph.
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <JsonLd data={siteGraph} />
        <div className="site">{children}</div>
      </body>
    </html>
  );
}
