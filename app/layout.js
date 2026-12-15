import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { CONFIG } from "@/lib/config";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans", display: "swap" });

export const metadata = {
  title: `${siteConfig.brandName} | Cheap Domestic & International Flights`,
  description: `Book domestic and international flights with ${siteConfig.brandName}. Talk to a live travel expert 24/7.`,
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.brandName,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  telephone: siteConfig.phoneDial,
  email: siteConfig.supportEmail,
  openingHours: "Mo-Su 00:00-23:59",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}

        {/* GOOGLE ADS TAG: set CONFIG.googleAdsId in lib/config.js to enable */}
        {CONFIG.googleAdsId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${CONFIG.googleAdsId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${CONFIG.googleAdsId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
