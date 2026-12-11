/**
 * Announces a site event for an analytics integration to pick up. Nothing listens
 * yet: an integration subscribes with `addEventListener("erk:analytics", ...)`.
 */
export function trackEvent(event: string) {
  window.dispatchEvent(new CustomEvent("erk:analytics", { detail: { event } }));
}
