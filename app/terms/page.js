import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = { title: `Terms & Conditions | ${siteConfig.brandName}` };

export default function Terms() {
  return (
    <>
      <Header />
      <section className="legal">
        <div className="container narrow">
          <Link href="/" className="back">&larr; Back to home</Link>
          <h1>Terms &amp; Conditions</h1>
          <h3>Who we are</h3>
          <p>
            {siteConfig.brandAttribution}. {siteConfig.legalName} is an independent travel agency and is not directly affiliated with any airline.
            All airline names and trademarks belong to their respective owners.
          </p>
          <h3>Fares</h3>
          <p>
            Displayed fares reflect current round-trip Economy starting fares including mandatory airline taxes and carrier fees;
            live seat availability is confirmed by phone prior to payment and ticketing.
          </p>
          <h3>Changes and cancellations</h3>
          <p>
            Changes, cancellations, and refunds follow the issuing airline&apos;s fare rules.
            See our <Link href="/cancellation-refund-policy">Cancellation &amp; Refund Policy</Link> for full details.
          </p>
          <h3>Contact</h3>
          <p>
            Email <a href={siteConfig.emailHref}>{siteConfig.supportEmail}</a> or call{" "}
            <PhoneLink className="info-link">
              <PhoneText />
            </PhoneLink>
            .
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
