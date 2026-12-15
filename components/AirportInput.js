"use client";

import { useState } from "react";
import { searchAirports } from "@/lib/airports";
import Icon from "./Icon";

/* Airport input with dropdown suggestions + keyboard navigation */
export default function AirportInput({ id, icon, label, placeholder, value, onChange }) {
  const [matches, setMatches] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  function handleInput(e) {
    const v = e.target.value;
    onChange(v);
    const m = searchAirports(v);
    setMatches(m);
    setActive(-1);
    setOpen(m.length > 0);
  }

  function pick([code, name]) {
    onChange(`${name} (${code})`);
    setOpen(false);
  }

  function handleKeyDown(e) {
    if (!open || !matches.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      pick(matches[active]);
    }
  }

  return (
    <div className="field ac-wrap">
      <Icon name={icon} size={22} className="ico" />
      <div className="field-body">
        <label htmlFor={id}>{label}</label>
        <input
          type="text"
          id={id}
          placeholder={placeholder}
          required
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
      </div>
      <ul className={`ac-list${open ? " open" : ""}`}>
        {matches.map((a, i) => (
          <li key={a[0]} className={i === active ? "active" : undefined} onMouseDown={() => pick(a)}>
            <b>{a[0]}</b>
            {a[1]}
          </li>
        ))}
      </ul>
    </div>
  );
}
