import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: {
    default: "SellAnyConsole — Sell PS5, PS4 & Xbox for Instant Cash in UAE",
    template: "%s | SellAnyConsole",
  },
  description: SITE.description,
  keywords: [
    "sell PS5 UAE",
    "sell Xbox UAE",
    "sell PlayStation Dubai",
    "used console buyer UAE",
    "instant cash console",
    "free pickup Dubai",
    "sell gaming console Abu Dhabi",
    "PS5 buyer UAE",
    "Xbox buyer Dubai",
  ],
  authors: [{ name: "SellAnyConsole" }],
  creator: "SellAnyConsole",
  metadataBase: new URL(SITE.url),
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE.url,
    title: "SellAnyConsole — Instant Cash for Your Console in UAE",
    description: SITE.description,
    siteName: "SellAnyConsole",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SellAnyConsole — We buy PS5, PS4 & Xbox in UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SellAnyConsole — Sell Your Console for Instant Cash",
    description: SITE.description,
    images: ["/og-image.jpg"],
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
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SellAnyConsole",
              description: SITE.description,
              url: SITE.url,
              telephone: "+971509017033",
              address: {
                "@type": "PostalAddress",
                addressCountry: "AE",
              },
              areaServed: "AE",
              priceRange: "AED",
              openingHours: "Mo-Su 09:00-21:00",
            }),
          }}
        />
      </head>
      <body className="bg-void text-ink antialiased">
        <SmoothScrollProvider>
          <LoadingScreen />
          <CustomCursor />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
