import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import PhoneLink, { PhoneText } from "./PhoneLink";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="light" id="ftr" />
            <p>
              <strong>{siteConfig.legalName}</strong> — Domestic &amp; international flight booking desk with live travel experts available 24/7.
            </p>
            <p className="footer-address">
              {siteConfig.address.full}
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <div className="footer-links">
              <a href="/#deals">Flight Deals</a>
              <a href="/#why">Why Us</a>
              <a href="/#faq">FAQ</a>
              <Link href="/about">About Us</Link>
              <Link href="/cancellation-refund-policy">Cancellation &amp; Refund Policy</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="footer-links">
              <PhoneLink className="footer-call"><Icon name="phone" size={18} /> <PhoneText /></PhoneLink>
              <a href={siteConfig.emailHref}><Icon name="mail" size={18} /> {siteConfig.supportEmail}</a>
              <span className="footer-meta-row"><Icon name="clock" size={18} /> {siteConfig.operatingHours}</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="disclaimer">
            <strong>Independent Travel Agency Disclosure:</strong> {siteConfig.legalName} ({siteConfig.domain})
            is an independent third-party flight booking desk and is not directly affiliated with, endorsed by, or acting on behalf of any specific airline.
            Principal business address: {siteConfig.address.full}. All carrier names and trademarks belong to their respective owners.
          </p>
          <p className="copy" suppressHydrationWarning>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
