import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { CONFIG } from "@/lib/config";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans", display: "swap" });

export const metadata = {
  title: "SkyBridge Fares | Cheap Domestic & International Flights",
  description: "Book cheap domestic and international flights with SkyBridge Fares. Talk to a real travel expert 24/7.",
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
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
