import { META_PIXEL_ID } from "../data/site";
import { getMarketingConsent } from "./marketingConsent";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

/** Ne charge le SDK qu'après un accord publicitaire encore valide. */
function loadMetaPixel(): boolean {
  if (typeof window === "undefined" || getMarketingConsent() !== "granted") return false;
  if (window.fbq) return true;

  /* eslint-disable */
  (function (f: Window, b: Document, e: string, v: string, n: any, t: any, s: any) {
    if (f.fbq) return;
    n = f.fbq = function (...args: unknown[]) {
      n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js", undefined, undefined, undefined);
  /* eslint-enable */

  window.fbq!("consent", "revoke");
  window.fbq!("init", META_PIXEL_ID);
  window.fbq!("consent", "grant");
  return true;
}

/** Les événements refusés ne sont ni envoyés ni rejoués après un accord ultérieur. */
export function trackMetaEvent(eventName: "PageView" | "Contact" | "Lead") {
  if (loadMetaPixel()) window.fbq?.("track", eventName);
}
