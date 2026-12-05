import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { preload } from "react-dom";
import { RevealObserver } from "@/components/RevealObserver";
import { jsonLdHtml, site } from "@/site";
import "./globals.css";

const interTight = localFont({
  src: "../fonts/inter-tight-latin-wght-normal.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

const robotoMono = localFont({
  src: "../fonts/roboto-mono-latin-wght-normal.woff2",
  variable: "--font-roboto-mono",
  weight: "100 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "AI inspection",
    "drone inspection",
    "power line inspection",
    "pipeline inspection",
    "geothermal",
    "thermal analysis",
    "predictive maintenance",
    "VR training",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: site.themeColor.dark },
  ],
};

/** Applies a saved theme before the page paints, and marks that scripts run (for the reveals). */
const headScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("gridvanta-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  preload("/video/gridvanta-inspection-poster.webp", { as: "image", fetchPriority: "high" });
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${robotoMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
