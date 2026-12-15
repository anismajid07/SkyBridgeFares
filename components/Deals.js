import PhoneLink from "./PhoneLink";
import Icon from "./Icon";

const DEALS = [
  { from: ["JFK", "New York"], to: ["LAX", "Los Angeles"], price: "$129", intl: false },
  { from: ["ORD", "Chicago"], to: ["MIA", "Miami"], price: "$98", intl: false },
  { from: ["DFW", "Dallas"], to: ["LAS", "Las Vegas"], price: "$89", intl: false },
  { from: ["JFK", "New York"], to: ["LHR", "London"], price: "$449", intl: true },
  { from: ["LAX", "Los Angeles"], to: ["HND", "Tokyo"], price: "$599", intl: true },
  { from: ["IAH", "Houston"], to: ["CUN", "Cancun"], price: "$219", intl: true },
];

export default function Deals() {
  return (
    <section className="section" id="deals">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Popular right now</span>
          <h2 className="section-title">Popular Flight Deals</h2>
          <p className="section-lead">Hand-picked round-trip fares on routes travelers love. Call to lock in today&apos;s price.</p>
        </div>
        <div className="routes">
          {DEALS.map((d) => (
            <PhoneLink key={d.from[0] + d.to[0]} className="ticket">
              <div className="ticket-top">
                <span className={`ticket-tag${d.intl ? " intl" : ""}`}>{d.intl ? "International" : "Domestic"}</span>
                <div className="ticket-route">
                  <div>
                    <div className="code">{d.from[0]}</div>
                    <div className="city">{d.from[1]}</div>
                  </div>
                  <div className="ticket-path"><Icon name="plane" size={20} style={{ transform: "rotate(45deg)" }} /></div>
                  <div className="end">
                    <div className="code">{d.to[0]}</div>
                    <div className="city">{d.to[1]}</div>
                  </div>
                </div>
              </div>
              <div className="ticket-bottom">
                <div className="ticket-price">
                  <small>Round-trip from</small>
                  <b>{d.price}*</b>
                </div>
                <span className="ticket-cta">Call to book <Icon name="arrowRight" size={16} /></span>
              </div>
            </PhoneLink>
          ))}
        </div>
        <p className="fine">*Example fares. Prices change often and are not guaranteed until booked. Taxes and fees may apply.</p>
      </div>
    </section>
  );
}
