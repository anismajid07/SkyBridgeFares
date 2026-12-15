import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import PhoneLink, { PhoneText } from "./PhoneLink";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" aria-label="SkyBridge Fares home">
          <Logo id="hdr" />
        </Link>

        <nav className="nav">
          <a href="/#deals">Deals</a>
          <a href="/#why">Why Us</a>
          <a href="/#faq">FAQ</a>
          <Link href="/about">About</Link>
        </nav>

        <PhoneLink className="header-call">
          <span className="header-call-label">
            <small><span className="agent-dot"></span>Real people answer here</small>
            <strong><PhoneText /></strong>
          </span>
          <span className="header-call-btn"><Icon name="phone" size={20} /></span>
          <span className="header-call-mobile"><Icon name="phone" size={14} /> Call <PhoneText /></span>
        </PhoneLink>
      </div>
    </header>
  );
}
