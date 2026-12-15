"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SearchForm from "./SearchForm";
import CallModal from "./CallModal";
import PhoneLink, { PhoneText } from "./PhoneLink";
import Icon from "./Icon";
import { CONFIG } from "@/lib/config";

export default function HomeClient() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState("default");
  const [progress, setProgress] = useState(0);
  const [search, setSearch] = useState(null); // search shown in popup
  const [result, setResult] = useState(null); // result card on the page
  const timer = useRef(null);
  const openRef = useRef(false);
  openRef.current = open;

  const closeModal = useCallback(() => {
    setOpen(false);
    clearInterval(timer.current);
    try { sessionStorage.setItem("sb_popup_dismissed", "1"); } catch {}
  }, []);

  // Popup immediately on page load (0ms delay, respecting session dismissal)
  useEffect(() => {
    if (!CONFIG.showPopupOnLoad) return;
    try {
      if (sessionStorage.getItem("sb_popup_dismissed") === "1") return;
    } catch {}
    if (!openRef.current) {
      setView("default");
      setOpen(true);
    }
  }, []);

  // Escape closes popup
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearInterval(timer.current);
    };
  }, [closeModal]);

  // Search: searching animation -> fare quote -> call
  function handleSearch(data) {
    setSearch(data);
    setProgress(0);
    setView("loading");
    setOpen(true);

    const start = Date.now();
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / CONFIG.searchAnimationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer.current);
        setView("quote");
        setResult(data);
      }
    }, 100);
  }

  return (
    <>
      {/* HERO + SEARCH FORM */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <h1>Fly anywhere for less.<br /><span className="grad-text">Book smart &amp; save.</span></h1>
            <p className="hero-sub">Domestic &amp; international flight deals, booked with a real travel expert.</p>
          </div>
          <SearchForm onSearch={handleSearch} />
          <div className="hero-trust">
            <span><Icon name="headset" size={18} /> Real people, 24/7</span>
            <span><Icon name="tag" size={18} /> Phone-only fares</span>
            <span><Icon name="globe" size={18} /> Domestic &amp; international</span>
            <span><Icon name="shield" size={18} /> Secure booking</span>
          </div>
          <PhoneLink className="btn btn-cta hero-mobile-call">
            <Icon name="phone" size={18} /> Call Now: <PhoneText />
          </PhoneLink>
        </div>
      </section>

      {/* SEARCH RESULT (shown after search) */}
      {result && (
        <section className="results" id="results">
          <div className="container">
            <div className="result-card">
              <div className="result-info">
                <div className="result-label">Your search</div>
                <div className="result-route">{result.routeText}</div>
                <div className="result-meta">{result.metaText}</div>
              </div>
              <div className="result-price">
                <small>Published sample fare (taxes incl.)</small>
                <b>{result.priceText}</b>
              </div>
              <PhoneLink className="btn btn-cta btn-lg">
                <Icon name="phone" size={20} /> Call to Book: <PhoneText />
              </PhoneLink>
            </div>
            <p className="fine">
              Displayed fares reflect verified Economy quotes including mandatory taxes and carrier fees at time of publication; exact seat availability is confirmed by phone prior to payment.
            </p>
          </div>
        </section>
      )}

      {/* POPUP */}
      <CallModal open={open} view={view} progress={progress} search={search} onClose={closeModal} />
    </>
  );
}
