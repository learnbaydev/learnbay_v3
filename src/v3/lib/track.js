
export function track(event, params = {}) {
    if (typeof window === "undefined")
        return;
    const w = window;
    const payload = { page_path: window.location.pathname, ...params };
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event, ...payload });
    w.gtag?.("event", event, payload);
}
