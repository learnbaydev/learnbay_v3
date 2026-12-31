import { getEndPoint } from "@/components/Global/Form/formFunction";

/**
 * learnbay_v3 port: every v3 form (hero demo form, popups, counselling dialog, blog lead forms) posts
 * here instead of the source's unset NEXT_PUBLIC_LEAD_ENDPOINT. The endpoint is the same getform inbox
 * the page used before the redesign (getEndPoint(pathname) in components/Global/Form/formFunction.js),
 * and the field names match the site's main Form (name, email, phone, workExperience, platform, url,
 * country / region / city), plus the v3 form's own context fields.
 */
async function ipLocation() {
    try {
        const r = await fetch("https://ipinfo.io/json?token=bc89c2010abac0");
        if (!r.ok) throw new Error(String(r.status));
        const { country, region, city } = await r.json();
        return { country, region, city: city || "Unknown" };
    } catch {
        return { country: "Country Undefined", region: "Region Undefined", city: "City Undefined" };
    }
}

/** Returns a fetch Response-like { ok }. */
export async function submitLead(lead) {
    const fd = new FormData();
    const put = (k, v) => {
        if (v !== undefined && v !== null && v !== "") fd.append(k, String(v));
    };
    put("name", lead.name);
    put("email", lead.email);
    put("phone", lead.phone);
    put("workExperience", lead.experience);
    put("platform", lead.program);
    put("course", lead.course);
    put("url", window.location.pathname + window.location.search);
    put("mode", lead.mode);
    put("intent", lead.intent);
    put("source", lead.source);
    put("form_location", lead.form_location);
    put("isoCountry", lead.country);
    (lead.programs ?? []).forEach((p) => put("programs", p));
    put("message", lead.message);
    const loc = await ipLocation();
    put("country", loc.country);
    put("region", loc.region);
    put("city", loc.city);
    const res = await fetch(getEndPoint(window.location.pathname), { method: "POST", body: fd });
    return { ok: res.status === 200 || res.ok };
}
