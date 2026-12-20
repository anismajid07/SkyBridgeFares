import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: `About Us | ${siteConfig.brandName}`,
  description: `Learn about ${siteConfig.brandName} (${siteConfig.legalName}), our St. Petersburg, FL travel desk, and how we help travelers book flights 24/7.`,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="legal">
        <div className="container narrow">
          <Link href="/" className="back">&larr; Back to home</Link>
          <span className="eyebrow">Independent Travel Desk</span>
          <h1>About {siteConfig.brandName}</h1>
          <p className="legal-lead">
            {siteConfig.brandAttribution}. Our St. Petersburg, Florida-based travel assistance desk helps domestic and international
            travelers compare current airfares, multi-city itineraries, last-minute bookings, and flight changes with live human agents 24/7.
          </p>

          <div className="info-card">
            <h2>Company &amp; Registration Information</h2>
            <dl className="info-grid">
              <div>
                <dt>Legal Business Name</dt>
                <dd>{siteConfig.legalName}</dd>
              </div>
              <div>
                <dt>Brand / Website</dt>
                <dd>{siteConfig.brandName} ({siteConfig.domain})</dd>
              </div>
              <div>
                <dt>Principal Address</dt>
                <dd>{siteConfig.address.full}</dd>
              </div>
              <div>
                <dt>Operating Hours</dt>
                <dd>{siteConfig.operatingHours}</dd>
              </div>
              <div>
                <dt>Customer Support Phone</dt>
                <dd>
                  <PhoneLink className="info-link">
                    <PhoneText />
                  </PhoneLink>
                </dd>
              </div>
              <div>
                <dt>Support Email</dt>
                <dd>
                  <a className="info-link" href={siteConfig.emailHref}>
                    {siteConfig.supportEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <h3>How We Help Travelers</h3>
          <p>
            Whether you are booking a straightforward round-trip flight across the United States or coordinating an international
            multi-stop itinerary, our reservation specialists compare schedules and fare classes across major airlines to find
            convenient routing and clear pricing without automated bots or hidden steps.
          </p>

          <h3>Independent Third-Party Disclosure</h3>
          <p>
            {siteConfig.legalName} ({siteConfig.brandName}) acts as an independent third-party flight reservation service and is not
            affiliated with, endorsed by, or acting on behalf of any specific airline. All airline fares, mandatory government taxes,
            and carrier-imposed fees are disclosed clearly before any ticket is issued.
          </p>

          <div className="legal-cta-box">
            <div>
              <h3>Speak With a Live Reservation Specialist</h3>
              <p>Available 24/7 for new bookings, flight changes, and fare comparisons.</p>
            </div>
            <PhoneLink className="btn btn-cta">
              <Icon name="phone" size={18} /> Call Now: <PhoneText />
            </PhoneLink>
          </div>
        </div>
      </main>
      <Footer />
      <PhoneLink className="mobile-call">
        <Icon name="phone" size={18} /> Call Now: <PhoneText />
      </PhoneLink>
    </>
  );
}
