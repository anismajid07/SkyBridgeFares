import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import PhoneLink, { PhoneText } from "./PhoneLink";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="light" id="ftr" />
            <p>Domestic &amp; international flight deals, booked with a real travel expert. Available 24/7.</p>
          </div>
          <div>
            <h4>Company</h4>
            <div className="footer-links">
              <a href="/#deals">Flight Deals</a>
              <a href="/#why">Why Us</a>
              <a href="/#faq">FAQ</a>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="footer-links">
              <PhoneLink className="footer-call"><Icon name="phone" size={18} /> <PhoneText /></PhoneLink>
              <a href="mailto:support@example.com"><Icon name="mail" size={18} /> support@example.com</a>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><Icon name="clock" size={18} /> Open 24 hours, 7 days</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="disclaimer">
            <strong>Disclaimer:</strong> SkyBridge Fares is an independent travel agency and is not affiliated with,
            endorsed by, or acting on behalf of any airline. All trademarks belong to their respective owners.
          </p>
          <p className="copy" suppressHydrationWarning>
            © {new Date().getFullYear()} SkyBridge Fares. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
