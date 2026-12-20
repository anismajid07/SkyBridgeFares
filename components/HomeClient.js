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
  const [search, setSearch] = useState(null); // search + live flights shown in popup
  const [result, setResult] = useState(null); // result card on the page
  const timer = useRef(null);
  const abortRef = useRef(null);
  const openRef = useRef(false);
  openRef.current = open;

  const closeModal = useCallback(() => {
    setOpen(false);
    clearInterval(timer.current);
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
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
      if (abortRef.current) abortRef.current.abort();
    };
  }, [closeModal]);

  // Search: loading state -> fetch /api/flights -> live results or fallback
  async function handleSearch(data) {
    if (abortRef.current) abortRef.current.abort();
    clearInterval(timer.current);

    setSearch({ ...data, flights: [], fallback: false });
    setProgress(15);
    setView("loading");
    setOpen(true);

    timer.current = setInterval(() => {
      setProgress((prev) => (prev < 90 ? Math.min(90, prev + 8) : prev));
    }, 150);

    const hasValidRoute =
      data.fromCode &&
      data.toCode &&
      data.fromCode !== data.toCode &&
      data.depart &&
      (data.trip === "oneway" || data.ret);

    let flights = [];
    let fallback = true;

    if (hasValidRoute) {
      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const params = new URLSearchParams({
          from: data.fromCode,
          to: data.toCode,
          depart: data.depart,
          trip: data.trip,
          cabin: data.cabinCode,
          adults: String(data.adults),
        });
        if (data.ret) params.set("ret", data.ret);

        const res = await fetch(`/api/flights?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const json = await res.json();
          flights = Array.isArray(json?.flights) ? json.flights : [];
          fallback = Boolean(json?.fallback) || flights.length === 0;
        }
      } catch (err) {
        if (err?.name === "AbortError") return;
        fallback = true;
      } finally {
        if (abortRef.current === controller) abortRef.current = null;
      }
    }

    clearInterval(timer.current);
    setProgress(100);

    const lowestPrice = flights.length > 0 && typeof flights[0].price === "number"
      ? `$${flights[0].price.toLocaleString()}`
      : "Call for live fare";

    const finalData = { ...data, flights, fallback, lowestPrice };
    setSearch(finalData);
    setResult(finalData);
    setView("results");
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
                <small>{result.flights?.length ? "Live lowest fare" : "Live phone quote"}</small>
                <b>{result.lowestPrice}</b>
              </div>
              <PhoneLink className="btn btn-cta btn-lg">
                <Icon name="phone" size={20} /> Call to Book: <PhoneText />
              </PhoneLink>
            </div>
            <p className="fine">
              {result.flights?.length
                ? "Live fares include mandatory taxes and carrier fees; call our travel desk to confirm seat availability and book."
                : "Call our 24/7 travel desk for live availability and airline pricing on this route."}
            </p>
          </div>
        </section>
      )}

      {/* POPUP */}
      <CallModal open={open} view={view} progress={progress} search={search} onClose={closeModal} />
    </>
  );
}
