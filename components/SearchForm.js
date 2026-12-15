"use client";

import { useEffect, useState } from "react";
import AirportInput from "./AirportInput";
import Icon from "./Icon";
import { findAirport, estimateFare } from "@/lib/airports";

const fmtDate = (d) =>
  d ? new Date(d + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "";
const cityName = (a, raw) => (a ? a[1].split(",")[0] : raw.split(" (")[0]);

export default function SearchForm({ onSearch }) {
  const [tripType, setTripType] = useState("round");
  const [travelers, setTravelers] = useState("1 Traveler");
  const [cabin, setCabin] = useState("Economy");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [depart, setDepart] = useState("");
  const [ret, setRet] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  const oneWay = tripType === "oneway";

  function handleDepart(v) {
    setDepart(v);
    if (ret && ret < v) setRet("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const fromA = findAirport(from), toA = findAirport(to);
    const roundTrip = tripType === "round";
    const pax = parseInt(travelers, 10) || 1;
    const fromName = cityName(fromA, from), toName = cityName(toA, to);
    const routeText = `${fromName}${fromA ? " (" + fromA[0] + ")" : ""} ${roundTrip ? "⇄" : "→"} ${toName}${toA ? " (" + toA[0] + ")" : ""}`;
    const metaText = [
      roundTrip ? "Round-trip" : "One-way",
      fmtDate(depart) + (roundTrip && ret ? " – " + fmtDate(ret) : ""),
      `${pax} traveler${pax > 1 ? "s" : ""}`,
      cabin,
    ].filter(Boolean).join(" · ");

    let priceText = "Call for price";
    if (fromA && toA && fromA !== toA) {
      const est = estimateFare(fromA, toA, { roundTrip, cabin, travelers: pax });
      priceText = `$${est.low.toLocaleString()} – $${est.high.toLocaleString()}`;
    }

    onSearch({ routeText, metaText, priceText });
  }

  return (
    <form className="search-card" id="searchForm" autoComplete="off" onSubmit={handleSubmit}>
      <div className="search-top">
        <div className="segmented" role="tablist" aria-label="Trip type">
          <button type="button" className={!oneWay ? "active" : ""} onClick={() => setTripType("round")}>Round-trip</button>
          <button type="button" className={oneWay ? "active" : ""} onClick={() => setTripType("oneway")}>One-way</button>
        </div>
        <div className="chips">
          <label className="chip">
            <Icon name="users" size={16} />
            <select aria-label="Travelers" value={travelers} onChange={(e) => setTravelers(e.target.value)}>
              <option>1 Traveler</option>
              <option>2 Travelers</option>
              <option>3 Travelers</option>
              <option>4 Travelers</option>
              <option>5+ Travelers</option>
            </select>
          </label>
          <label className="chip">
            <Icon name="plane" size={16} />
            <select aria-label="Cabin class" value={cabin} onChange={(e) => setCabin(e.target.value)}>
              <option>Economy</option>
              <option>Premium Economy</option>
              <option>Business</option>
              <option>First</option>
            </select>
          </label>
        </div>
      </div>

      <div className="fields-row">
        <div className="route-pair">
          <AirportInput id="from" icon="takeoff" label="From" placeholder="City or airport" value={from} onChange={setFrom} />
          <button type="button" className="swap" aria-label="Swap cities" onClick={() => { setFrom(to); setTo(from); }}>
            <Icon name="swap" size={18} />
          </button>
          <AirportInput id="to" icon="landing" label="To" placeholder="City or airport" value={to} onChange={setTo} />
        </div>

        <div className="field dates">
          <div className="date-part">
            <Icon name="calendar" size={22} className="ico" />
            <div className="field-body">
              <label htmlFor="depart">Depart</label>
              <input id="depart" type="date" required min={today || undefined} value={depart} onChange={(e) => handleDepart(e.target.value)} />
            </div>
          </div>
          {!oneWay && (
            <div className="date-part">
              <div className="field-body">
                <label htmlFor="return">Return</label>
                <input id="return" type="date" min={depart || today || undefined} value={ret} onChange={(e) => setRet(e.target.value)} />
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="btn-search"><Icon name="search" size={20} /> Search</button>
      </div>

      <div className="extras-row">
        <label><input type="checkbox" /> Direct flights only</label>
        <label><input type="checkbox" /> Flexible dates</label>
      </div>
    </form>
  );
}
