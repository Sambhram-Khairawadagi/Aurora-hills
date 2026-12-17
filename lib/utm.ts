export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
}

const storageKey = "aurora_utm_params";
const fields = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"] as const;
let sessionFallback: UtmParams | undefined;

export function getStoredUtm(): UtmParams {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const current: UtmParams = {};
  for (const field of fields) {
    const value = params.get(field)?.trim();
    if (value && value.length <= 4000) current[field] = value;
  }
  if (current.gclid) {
    current.utm_source ||= "google_ads";
    current.utm_medium ||= "cpc";
  }

  // A new tagged arrival must not inherit another campaign's click ID or keyword.
  if (current.gclid || current.utm_source || current.utm_campaign || current.utm_medium) {
    sessionFallback = current;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(current));
    } catch {
      // Storage can be blocked in mobile browsers. The URL is still usable.
    }
    return { ...current };
  }
  if (!sessionFallback) {
    try {
      const stored = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
      const previous: UtmParams = {};
      for (const field of fields) {
        const value = stored?.[field];
        if (typeof value === "string" && value.length <= 4000) previous[field] = value;
      }
      sessionFallback = previous;
    } catch {
      sessionFallback = {};
    }
  }
  return { ...sessionFallback, ...current };
}

export const getUtmParams = getStoredUtm;

export function isGoogleAdsTraffic(): boolean {
  if (typeof window === "undefined") return false;
  const utm = getStoredUtm();
  return (
    utm.utm_source === "google" ||
    utm.utm_source === "google_ads" ||
    utm.utm_medium === "cpc" ||
    Boolean(utm.gclid)
  );
}
