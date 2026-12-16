import type { Metadata, Viewport } from "next";
import { projectMap } from "@/lib/seo";
import localFont from "next/font/local";
import "./globals.css";
import { GOOGLE_TAG_ID } from "@/lib/gtag";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#102D25",
};


const inter = localFont({
  src: "./fonts/plusjakartasans/variable.woff2",
  display: "swap",
  variable: "--font-sans",
  weight: "200 800",
});

const playfair = localFont({
  src: "./fonts/playfairdisplay/variable.woff2",
  display: "swap",
  variable: "--font-serif",
  weight: "400 900",
});

const vintage = localFont({
  preload: false,
  src: "./fonts/cormorantgaramond/variable.woff2",
  display: "swap",
  variable: "--font-vintage",
  weight: "400 700",
});

const kannada = localFont({
  preload: false,
  src: "./fonts/notosanskannada/variable.woff2",
  display: "swap",
  variable: "--font-kannada",
  weight: "400 900",
});

const siteTitle = "Aurora Hills Dharwad | Premium Villa Plots From ₹42 Lakh";
const siteDescription = "Explore premium township villa plots in Dharwad from ₹42 lakh. Compare 30x40, 30x50 and 40x60 ft sizes, review project details and arrange a guided site visit.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL("https://www.theaurorahills.com"),
  alternates: { canonical: "https://www.theaurorahills.com" },
  authors: [{ name: "The Aurora Hills & Property Basket" }],
  creator: "Property Basket",
  publisher: "The Aurora Hills",
  openGraph: {
    title: siteTitle, description: siteDescription,
    url: "https://www.theaurorahills.com", siteName: "The Aurora Hills",
    images: [{ url: "/images/gallery/oct-main-boulevard-water-tank.webp", width: 1448, height: 952, alt: "Actual site at The Aurora Hills, Dharwad" }],
    locale: "en_IN", type: "website",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: ["/images/gallery/oct-main-boulevard-water-tank.webp"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.png", type: "image/png" }], apple: [{ url: "/apple-icon.png" }] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.theaurorahills.com/#organization",
      "name": "The Aurora Hills",
      "url": "https://www.theaurorahills.com",
      "logo": "https://www.theaurorahills.com/images/aurora-hills-logo.png",
      "telephone": "+91-8970198701",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-8970198701",
        "contactType": "sales"
      }
    },
    {
      "@type": "Place",
      "@id": "https://www.theaurorahills.com/#place",
      "name": "The Aurora Hills, Dharwad",
      "description": "Premium township villa plots in Dharwad. Plot sizes include 30x40, 30x50 and 40x60 ft. Project starting price is INR 42 lakh; individual availability and quotations require confirmation.",
      "hasMap": projectMap,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sunset Viewpoint, Kelgeri",
        "addressLocality": "Dharwad",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.theaurorahills.com/#website",
      "url": "https://www.theaurorahills.com",
      "name": "The Aurora Hills",
      "publisher": {
        "@id": "https://www.theaurorahills.com/#organization"
      },
      "about": { "@id": "https://www.theaurorahills.com/#place" },
      "inLanguage": "en-IN"
    }
  ]
};

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google tag (gtag.js) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', ${JSON.stringify(GOOGLE_TAG_ID).replace(/</g, "\\u003c")});
            `,
          }}
        />
        {process.env.NODE_ENV === "production" && <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_TAG_ID)}`} />}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        {/* Additional project information */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="The Aurora Hills LLM Knowledge Factsheet" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="The Aurora Hills Comprehensive LLM Knowledge Base" />
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Dharwad, Hubli-Dharwad, Karnataka, India" />
        <meta name="city" content="Dharwad" />
        <meta name="state" content="Karnataka" />
        <meta name="country" content="India" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${vintage.variable} ${kannada.variable} font-sans antialiased selection:bg-gold-500 selection:text-forest-950`}>
        {children}
      </body>
    </html>
  );
}

