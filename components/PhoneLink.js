"use client";

import { CONFIG } from "@/lib/config";
import { trackCall } from "@/lib/tracking";

/* Click-to-call link: sets tel: href and fires the Google Ads conversion */
export default function PhoneLink({ className, children }) {
  return (
    <a className={className} href={`tel:${CONFIG.phoneDial}`} onClick={trackCall}>
      {children}
    </a>
  );
}

export function PhoneText() {
  return <>{CONFIG.phoneDisplay}</>;
}
