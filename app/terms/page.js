import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
            {siteConfig.legalName} is an independent travel agency located at {siteConfig.address.full}.
            We are not an airline and are not directly affiliated with any airline. All airline names and trademarks belong to their respective owners.
          </p>
          <h3>Fares</h3>
          <p>
            Published sample fares shown on this website reflect verified round-trip Economy quotes including mandatory taxes and carrier fees at time of publication.
            Seat availability and final fares are confirmed by phone prior to payment and ticketing.
          </p>
          <h3>Service fees</h3>
          <p>We may charge a booking or assistance service fee in addition to the airline fare. Any applicable fee is disclosed clearly before you authorize payment.</p>
          <h3>Changes and cancellations</h3>
          <p>
            Changes, cancellations, and refunds follow the issuing airline&apos;s fare rules plus any agency fees explained at booking.
            See our <Link href="/cancellation-refund-policy">Cancellation &amp; Refund Policy</Link> for full details.
          </p>
          <h3>Contact</h3>
          <p>
            Email <a href={siteConfig.emailHref}>{siteConfig.supportEmail}</a> or call{" "}
            <a href={siteConfig.phoneHref} className="phone-number-link"><span className="phone-number-text">{siteConfig.phoneDisplay}</span></a>.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
