import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = { title: `Privacy Policy | ${siteConfig.brandName}` };

export default function Privacy() {
  return (
    <>
      <Header />
      <section className="legal">
        <div className="container narrow">
          <Link href="/" className="back">&larr; Back to home</Link>
          <h1>Privacy Policy</h1>
          <p>
            {siteConfig.brandAttribution}. {siteConfig.legalName} (&quot;we&quot;, &quot;us&quot;) respects your privacy.
            This page explains what information we collect and how we use it.
          </p>
          <h3>Information we collect</h3>
          <p>
            Details you enter in our search form (cities, dates, travelers) and information you share on phone calls, such as your name and contact details.
            We may also collect standard analytics data (browser, device, pages visited) through cookies and tools such as Google Ads and Google Analytics.
          </p>
          <h3>How we use it</h3>
          <p>To help you find and book travel, to answer your questions, and to measure and improve our advertising and website.</p>
          <h3>Sharing</h3>
          <p>
            We may share booking details with airlines, travel partners and service providers when needed to complete your request.
            We do not sell your personal information.
          </p>
          <h3>Call recording</h3>
          <p>Calls may be recorded for quality and training purposes.</p>
          <h3>Contact</h3>
          <p>
            Questions? Email <a href={siteConfig.emailHref}>{siteConfig.supportEmail}</a>, call{" "}
            <PhoneLink className="info-link">
              <PhoneText />
            </PhoneLink>
            , or write to {siteConfig.legalName} at {siteConfig.address.full}.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
