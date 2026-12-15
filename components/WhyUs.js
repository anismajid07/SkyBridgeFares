import Icon from "./Icon";

const FEATURES = [
  { icon: "clock", title: "24/7 Travel Experts", text: "Real people, any time of day or night." },
  { icon: "tag", title: "Great Fares", text: "We compare many airlines to find you a good price." },
  { icon: "globe", title: "Domestic & International", text: "Coast to coast across the USA and worldwide." },
  { icon: "shield", title: "Secure Booking", text: "Your details are handled safely and privately." },
];

export default function WhyUs() {
  return (
    <section className="section alt" id="why">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why SkyBridge</span>
          <h2 className="section-title">Why Travelers Choose Us</h2>
          <p className="section-lead">Booking with a real expert means fewer headaches and better options.</p>
        </div>
        <div className="features">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="f-ico"><Icon name={f.icon} size={26} /></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
