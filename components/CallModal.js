"use client";

import PhoneLink, { PhoneText } from "./PhoneLink";
import Logo from "./Logo";
import Icon from "./Icon";

const STEPS = ["Searching live airline inventory…", "Checking available seats…", "Comparing carrier fares…", "Almost done…"];
const AIRLINES = [
  "American Airlines",
  "Delta",
  "United",
  "Southwest",
  "JetBlue",
  "Alaska Airlines",
  "British Airways",
  "Lufthansa",
  "Emirates",
  "Air Canada",
];

function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return "";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function formatStops(stops) {
  if (stops === 0) return "Nonstop";
  return stops === 1 ? "1 stop" : `${stops} stops`;
}

/* view: "default" | "loading" | "results" */
export default function CallModal({ open, view, progress, search, onClose }) {
  const loading = view === "loading";
  const showResults = view === "results" && !!search;
  const flights = showResults && Array.isArray(search.flights) ? search.flights : [];
  const hasFlights = flights.length > 0;
  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(progress / 25))];

  return (
    <div
      className={`modal-backdrop${open ? " show" : ""}`}
      aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={`modal${showResults ? " modal-wide" : ""}`} role="dialog" aria-labelledby="modalTitle">
        <button className="modal-close" aria-label="Close" onClick={onClose}><Icon name="x" size={18} /></button>
        <Logo size={32} id="mdl" />

        {/* Step 1: searching animation */}
        <div className="modal-loading" hidden={!loading}>
          <div className="plane-loader"><Icon name="plane" size={40} strokeWidth={1.8} /></div>
          <h3>Searching live flights…</h3>
          <p className="modal-sub">{search?.routeText}</p>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="loading-step">{step}</p>
        </div>

        {/* Step 2: live flight results / fallback / default */}
        <div hidden={loading}>
          {showResults ? (
            <div className="live-results-section">
              <div className="live-results-head">
                <div className="live-results-route">{search.routeText}</div>
                <div className="live-results-meta">{search.metaText}</div>
              </div>

              {hasFlights ? (
                <div className="live-flights-list" role="list">
                  {flights.map((f, idx) => (
                    <div className="live-flight-card" role="listitem" key={`${f.flightNumber || f.airline}-${idx}`}>
                      <div className="live-flight-left">
                        <div className="live-flight-airline">
                          <strong>{f.airline}</strong>
                          {f.flightNumber && <span className="live-flight-num">{f.flightNumber}</span>}
                        </div>
                        <div className="live-flight-times">
                          <span>{f.departTime || "—"}</span>
                          <span className="live-flight-arrow">→</span>
                          <span>{f.arriveTime || "—"}</span>
                        </div>
                        <div className="live-flight-meta">
                          <span>{formatStops(f.stops)}</span>
                          {f.durationMin > 0 && <span>· {formatDuration(f.durationMin)}</span>}
                        </div>
                      </div>
                      <div className="live-flight-right">
                        <div className="live-flight-price">
                          {typeof f.price === "number" ? `$${f.price.toLocaleString()}` : "Call"}
                        </div>
                        <PhoneLink className="btn btn-cta live-flight-btn">
                          <Icon name="phone" size={14} /> Call to Book
                        </PhoneLink>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="fallback-box">
                  <div className="agent-avatar"><Icon name="headset" size={26} /></div>
                  <h3 id="modalTitle">Call for Live Availability &amp; Pricing</h3>
                  <p className="modal-sub">
                    Our travel desk can check live airline inventory, unpublished fares, and seat availability for this route right away.
                  </p>
                </div>
              )}

              <PhoneLink className="btn btn-cta modal-phone">
                <Icon name="phone" size={20} /> Call to Book: <PhoneText />
              </PhoneLink>
              <div className="modal-badges">
                <span><Icon name="check" size={16} strokeWidth={3} /> Agents available now</span>
                <span><Icon name="check" size={16} strokeWidth={3} /> Phone-only deals</span>
              </div>
            </div>
          ) : (
            <>
              <div className="agent-avatar"><Icon name="headset" size={34} /></div>
              <h3 id="modalTitle">Need Help Planning? Call Us</h3>
              <p className="modal-sub">
                Compare fares &amp; book across major U.S. &amp; international airlines — 24/7
              </p>
              <div className="airlines-box">
                <div className="airlines-title">Supported Major Airlines</div>
                <div className="airlines-list">
                  {AIRLINES.map((name) => (
                    <span className="airline-pill" key={name}>{name}</span>
                  ))}
                </div>
                <p className="airlines-note">Independent flight booking assistance across all major carriers</p>
              </div>
              <PhoneLink className="btn btn-cta modal-phone">
                <Icon name="phone" size={20} /> <PhoneText />
              </PhoneLink>
              <div className="modal-badges">
                <span><Icon name="check" size={16} strokeWidth={3} /> Agents available now</span>
                <span><Icon name="check" size={16} strokeWidth={3} /> Phone-only deals</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
