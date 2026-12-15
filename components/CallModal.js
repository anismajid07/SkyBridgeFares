"use client";

import PhoneLink, { PhoneText } from "./PhoneLink";
import Logo from "./Logo";
import Icon from "./Icon";

const STEPS = ["Comparing airlines…", "Checking available seats…", "Finding the lowest fares…", "Almost done…"];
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

/* view: "default" | "loading" | "quote" */
export default function CallModal({ open, view, progress, search, onClose }) {
  const loading = view === "loading";
  const showQuote = view === "quote" && !!search;
  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(progress / 25))];

  return (
    <div
      className={`modal-backdrop${open ? " show" : ""}`}
      aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal" role="dialog" aria-labelledby="modalTitle">
        <button className="modal-close" aria-label="Close" onClick={onClose}><Icon name="x" size={18} /></button>
        <Logo size={32} id="mdl" />

        {/* Step 1: searching animation */}
        <div className="modal-loading" hidden={!loading}>
          <div className="plane-loader"><Icon name="plane" size={40} strokeWidth={1.8} /></div>
          <h3>Searching the best fares…</h3>
          <p className="modal-sub">{search?.routeText}</p>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="loading-step">{step}</p>
        </div>

        {/* Step 2: fare quote + call */}
        <div hidden={loading}>
          <div className="quote-box" hidden={!showQuote}>
            <div className="quote-route">{search?.routeText}</div>
            <div className="quote-meta">{search?.metaText}</div>
            <div className="quote-label">Published sample fare (taxes &amp; fees incl.)</div>
            <div className="quote-price">{search?.priceText}</div>
            <div className="quote-note">Exact seat availability is confirmed by phone prior to payment.</div>
          </div>
          <div className="agent-avatar"><Icon name="headset" size={showQuote ? 26 : 34} /></div>
          <h3 id="modalTitle">{showQuote ? "Ready to book? Call now" : "Need Help Planning? Call Us"}</h3>
          <p className="modal-sub">
            {showQuote
              ? "A travel expert will confirm live seat availability and book this flight for you."
              : "Compare fares & book across major U.S. & international airlines — 24/7"}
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
        </div>
      </div>
    </div>
  );
}
