import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: `Cancellation, Changes & Refund Policy | ${siteConfig.brandName}`,
  description: `Review ${siteConfig.legalName} 24-hour cancellation rules, airline fare policies, refund timelines, and 24/7 support details.`,
};

export default function CancellationRefundPolicyPage() {
  return (
    <>
      <Header />
      <main className="legal">
        <div className="container narrow">
          <Link href="/" className="back">&larr; Back to home</Link>
          <span className="eyebrow">Booking &amp; Refund Transparency</span>
          <h1>Cancellation, Changes &amp; Refund Policy</h1>
          <p className="legal-lead">
            At {siteConfig.legalName}, we believe every traveler should know exact cancellation,
            change, and refund terms before authorizing payment.
          </p>

          <h3>1. 24-Hour Risk-Free Cancellation Window</h3>
          <p>
            Under U.S. Department of Transportation (DOT) regulations, eligible flights booked at least 7 days prior to scheduled
            departure may be canceled within 24 hours of purchase for a full refund to the original form of payment, subject to
            applicable airline rules and any disclosed agency processing fees.
          </p>

          <h3>2. Airline Fare Rules &amp; Ticket Types</h3>
          <p>
            Outside the 24-hour window, refund eligibility, flight change fees, and fare differences are governed strictly by the
            issuing airline&apos;s specific fare class rules (for example, Basic Economy tickets are typically non-refundable and
            non-changeable, whereas Main Cabin or Refundable fares allow greater flexibility). Our agents explain the exact fare
            rules for your ticket before issuing.
          </p>

          <h3>3. Involuntary Schedule Changes &amp; Airline Cancellations</h3>
          <p>
            If an operating airline cancels your flight or makes a significant schedule change, our reservation desk assists you
            with rebooking onto an alternative flight or requesting an airline-authorized refund in accordance with the carrier&apos;s
            contract of carriage and applicable regulations.
          </p>

          <h3>4. Agency Service Fees &amp; Refund Timelines</h3>
          <p>
            Any applicable booking, change, or cancellation assistance service fees charged by {siteConfig.legalName} are disclosed
            both verbally and in writing prior to ticketing. Approved airline refunds typically process back to your original payment
            method within 7–14 business days (or 1–2 billing cycles depending on your card issuer).
          </p>

          <h3>5. How to Request a Cancellation or Change</h3>
          <p>
            To request a flight cancellation, itinerary modification, or refund status update, contact our 24/7 reservation desk
            directly by phone at{" "}
            <PhoneLink className="info-link">
              <PhoneText />
            </PhoneLink>{" "}
            or email{" "}
            <a className="info-link" href={siteConfig.emailHref}>
              {siteConfig.supportEmail}
            </a>
            . Written correspondence may also be sent to {siteConfig.legalName}, {siteConfig.address.full}.
          </p>

          <div className="legal-cta-box">
            <div>
              <h3>Need to Modify or Cancel a Booking?</h3>
              <p>Our 24/7 desk can review your airline&apos;s fare rules right away.</p>
            </div>
            <PhoneLink className="btn btn-cta">
              <Icon name="phone" size={18} /> Call <PhoneText />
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
