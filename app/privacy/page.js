import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Privacy Policy | SkyBridge Fares" };

export default function Privacy() {
  return (
    <><Header /><section className="legal">
      <div className="container narrow">
        <Link href="/" className="back">&larr; Back to home</Link>
        <h1>Privacy Policy</h1>
        <p>SkyBridge Fares (&quot;we&quot;, &quot;us&quot;) respects your privacy. This page explains what information we collect and how we use it.</p>
        <h3>Information we collect</h3>
        <p>Details you enter in our search form (cities, dates, travelers) and information you share on phone calls, such as your name and contact details. We may also collect standard analytics data (browser, device, pages visited) through cookies and tools such as Google Ads and Google Analytics.</p>
        <h3>How we use it</h3>
        <p>To help you find and book travel, to answer your questions, and to measure and improve our advertising and website.</p>
        <h3>Sharing</h3>
        <p>We may share booking details with airlines, travel partners and service providers when needed to complete your request. We do not sell your personal information.</p>
        <h3>Call recording</h3>
        <p>Calls may be recorded for quality and training purposes.</p>
        <h3>Contact</h3>
        <p>Questions? Email support@example.com.</p>
        <p><em>This is a template. Have it reviewed so it matches your business.</em></p>
      </div>
    </section><Footer /></>);
}

