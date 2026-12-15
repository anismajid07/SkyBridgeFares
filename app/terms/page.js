import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Terms & Conditions | SkyBridge Fares" };

export default function Terms() {
  return (
    <><Header /><section className="legal">
      <div className="container narrow">
        <Link href="/" className="back">&larr; Back to home</Link>
        <h1>Terms &amp; Conditions</h1>
        <h3>Who we are</h3>
        <p>SkyBridge Fares is an independent travel agency. We are not an airline and are not affiliated with any airline. All airline names and trademarks belong to their respective owners.</p>
        <h3>Fares</h3>
        <p>Fares shown on this website are examples only. They may change at any time and are not guaranteed until a booking is confirmed and ticketed.</p>
        <h3>Service fees</h3>
        <p>We may charge a service fee in addition to the airline fare. Any fee will be told to you before you book.</p>
        <h3>Changes and cancellations</h3>
        <p>Changes, cancellations and refunds follow the airline&apos;s fare rules plus any agency fees explained at booking.</p>
        <h3>Contact</h3>
        <p>Email support@example.com.</p>
        <p><em>This is a template. Have it reviewed so it matches your business.</em></p>
      </div>
    </section><Footer /></>);
}

