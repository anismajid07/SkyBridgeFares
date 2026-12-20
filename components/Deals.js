import PhoneLink from "./PhoneLink";
import Icon from "./Icon";
import { FLIGHT_DEALS } from "@/lib/flightDeals";

export default function Deals({ deals = FLIGHT_DEALS, lastUpdated }) {
  return (
    <section className="section" id="deals">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Current Round-Trip Starting Fares</span>
          <h2 className="section-title">Popular Flight Deals</h2>
          <p className="section-lead">
            Current round-trip Economy starting fares including mandatory airline taxes and carrier fees. Call to confirm live seat availability prior to payment.
          </p>
        </div>
        <div className="routes">
          {deals.map((d) => (
            <PhoneLink key={d.id} className="ticket">
              <div className="ticket-top">
                <div className="ticket-head-row">
                  <span className={`ticket-tag${d.intl ? " intl" : ""}`}>{d.intl ? "International" : "Domestic"}</span>
                  <span className="ticket-trip">{d.tripLabel}</span>
                </div>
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
                <ul className="ticket-carriers" aria-label={`Carrier fares for ${d.from[0]} to ${d.to[0]}`}>
                  {d.carriers.map((c) => (
                    <li key={c.name} className="ticket-carrier-row">
                      <span className="carrier-name">{c.name}</span>
                      <span className="carrier-price">{c.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ticket-bottom">
                <span className="ticket-included">Taxes &amp; fees included</span>
                <span className="ticket-cta">Call to book <Icon name="arrowRight" size={16} /></span>
              </div>
            </PhoneLink>
          ))}
        </div>
        <p className="fine">
          Displayed fares reflect current round-trip Economy starting fares including mandatory airline taxes and carrier fees; live seat availability is confirmed by phone prior to payment.
        </p>
        {lastUpdated && (
          <p className="fine" style={{ marginTop: 6 }}>
            Fares last updated: {lastUpdated}
          </p>
        )}
      </div>
    </section>
  );
}
