"use client";

import { siteConfig } from "@/lib/siteConfig";
import { trackCall } from "@/lib/tracking";

/* Click-to-call link: sets tel: href and fires the Google Ads conversion */
export default function PhoneLink({ className, children }) {
  const classes = className ? `${className} phone-number-link` : "phone-number-link";
  return (
    <a className={classes} href={siteConfig.phoneHref} onClick={trackCall}>
      {children}
    </a>
  );
}

export function PhoneText() {
  return <span className="phone-number-text">{siteConfig.phoneDisplay}</span>;
}
