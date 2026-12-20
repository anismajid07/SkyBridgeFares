import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: `Contact Us | ${siteConfig.brandName}`,
  description: `Contact ${siteConfig.brandName} (${siteConfig.legalName}) 24/7 by phone or email at ${siteConfig.address.full}.`,
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="legal">
        <div className="container narrow">
          <Link href="/" className="back">&larr; Back to home</Link>
          <span className="eyebrow">24/7 Customer Support</span>
          <h1>Contact {siteConfig.brandName}</h1>
          <p className="legal-lead">
            {siteConfig.brandAttribution}. Our live flight booking and reservation specialists are available 24 hours a day, 7 days a week.
          </p>

          <div className="info-card">
            <h2>Official Contact &amp; Business Details</h2>
            <dl className="info-grid">
              <div>
                <dt>Operator / Legal Entity</dt>
                <dd>{siteConfig.brandName} is a brand operated by {siteConfig.legalName}</dd>
              </div>
              <div>
                <dt>Principal Address</dt>
                <dd>{siteConfig.address.full}</dd>
              </div>
              <div>
                <dt>24/7 Reservation Phone</dt>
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
              <div>
                <dt>Operating Hours</dt>
                <dd>{siteConfig.operatingHours}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>{siteConfig.domain}</dd>
              </div>
            </dl>
          </div>

          <div className="legal-cta-box">
            <div>
              <h3>Call Our Live Flight Booking Desk</h3>
              <p>Speak with a reservation agent 24/7 for new bookings, flight changes, or fare quotes.</p>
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
