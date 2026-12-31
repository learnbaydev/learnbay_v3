import { asset } from "@/v3/a2p2/lib/asset";
/**
 * Current-employer logos for the alumni polaroids (client, 3 Dec 2026: "add current company logo in the cards").
 * Each is the company's own site icon (from its official domain, via Google's favicon service), trimmed and saved
 * at 72x72 in public/images/company-logos. Keys are the employer names exactly as the alumni data spells them.
 *
 * FLEECA, Appfabs Incorporation and Capital Technologies: logo files supplied by the client (3 Dec 2026). FLEECA uses
 * its truck mark only (the wordmark is unreadable at badge size); Capital Technologies' pale line mark is made for
 * dark backgrounds, so it sits on a dark tile. FactSet's site only publishes a 16px icon, so it is upscaled.
 */
const L = (key) => asset(`/images/company-logos/${key}.webp`);
const LOGOS = {
    Amazon: L("amazon"),
    "Appfabs Incorporation": L("appfabs"),
    "Axion Ray": L("axion-ray"),
    Capgemini: L("capgemini"),
    "Capital Technologies": L("capital-technologies"),
    Cendrol: L("cendrol"),
    Coforge: L("coforge"),
    Ericsson: L("ericsson"),
    FactSet: L("factset"),
    FLEECA: L("fleeca"),
    "General Motors": L("general-motors"),
    HCLTech: L("hcltech"),
    Isprava: L("isprava"),
    "JPMorgan Chase & Co.": L("jpmorgan"),
    "Macquarie Group": L("macquarie"),
    Motadata: L("motadata"),
    Prodapt: L("prodapt"),
    TCS: L("tcs"),
    TEKsystems: L("teksystems"),
    // TheMathCompany now trades as MathCo (mathco.com); the alumni data keeps the name they gave
    TheMathCompany: L("mathco"),
    Turing: L("turing"),
    Wipro: L("wipro"),
};
/** the employer's logo, or undefined when we have none (the card then shows no badge) */
export function companyLogo(name) {
    return name ? LOGOS[name.trim()] : undefined;
}
