import Icon from "./Icon";
import PhoneLink, { PhoneText } from "./PhoneLink";

const FAQS = [
  { q: "Are you an airline?", a: "No. SkyBridge Fares (operated by EMPIRIC GROWTH LLC) is an independent travel agency. We are not affiliated with any airline." },
  { q: "Why should I call instead of booking online?", a: "Our agents can compare options across airlines, handle complex trips and help with group or last-minute travel." },
  { q: "Do you book international flights?", a: "Yes, we book both domestic US flights and international flights." },
  { q: "How do I receive my ticket confirmation?", a: "Once your booking is completed by phone, your e-ticket and airline confirmation code are sent directly to your email." },
];

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p>Can&apos;t find what you&apos;re looking for? Our travel experts are one call away, day or night.</p>
          <PhoneLink className="btn btn-cta">
            <Icon name="phone" size={18} /> <PhoneText />
          </PhoneLink>
        </div>
        <div>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<Icon name="chevronDown" size={20} /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
