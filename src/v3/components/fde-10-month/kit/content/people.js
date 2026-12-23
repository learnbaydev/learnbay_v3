import { ASSET } from "@/v3/lib/asset";
// Private copy for the FDE Career Transition page (22 Dec 2026), from src/content/people.ts: this branch's own copy serves its other pages unchanged.
/**
 * Real people only. Photo-to-name pairs as verified (home-v8 check, 2026-11-24), with cut-outs made
 * with rembg (u2net_human_seg) into /images/people (MANIFEST.md there).
 *
 * Names, roles and companies are cross-checked against the client's real alumni zip (see alumni-real.ts).
 * The Figma "Kush Swaroop" video still shows Devang Handoo's face, so it is not used.
 */
import { fig } from "@/v3/content/assets";
import { stories } from "@/v3/content/home";
import { realAlumni } from "@/v3/content/alumni-real";
import { companyLogo } from "@/v3/content/company-logos";
import { tileBg } from "@/v3/content/tiles";
export { tileBg };
const cut = (slug) => ({ cut: `${ASSET}/images/people/${slug}-720.webp`, cutSmall: `${ASSET}/images/people/${slug}-400.webp` });
export const alumni = [
    // Identities cross-checked against the client's alumni zip (2026-11-25). The Figma had these photos
    // under the wrong names: "Bhagyashree Koche" is Ambika Sharma, "Nachiket Dixit" is Haneesh T K and
    // "Krishna Kant" is Devang Handoo. Roles and companies below are the zip's. "Harshvardhan Reddy D"
    // is not in the zip, so that photo/name pair is unverified and no longer shown.
    {
        name: "Ambika Sharma",
        from: "Data Intern",
        to: "Data Scientist",
        employer: "FLEECA",
        linkedin: "https://www.linkedin.com/in/ambika-sharma-036804246/",
        photo: fig("alumni-ambika-sharma.webp"),
        photoTiny: fig("alumni-ambika-sharma-300.webp"),
        ...cut("ambika-sharma"),
        tile: "yellow",
        ratio: 336 / 738,
    },
    {
        name: "Haneesh T K",
        from: "NDT Engineer",
        to: "Data Engineer",
        employer: "TCS",
        linkedin: "https://www.linkedin.com/in/haneesh-t-k-35a8a021/",
        photo: fig("alumni-haneesh-t-k.webp"),
        photoTiny: fig("alumni-haneesh-t-k-300.webp"),
        ...cut("haneesh-t-k"),
        tile: "mint",
        ratio: 720 / 829,
    },
    {
        name: "Devang Handoo",
        from: "Intern",
        to: "Junior Associate",
        employer: "Coforge",
        linkedin: "https://www.linkedin.com/in/devang-handoo-53b72628b/",
        photo: fig("alumni-devang-handoo.webp"),
        photoTiny: fig("alumni-devang-handoo-300.webp"),
        ...cut("devang-handoo"),
        tile: "peach",
        ratio: 600 / 716,
    },
];
/* Real alumni from the client's pack (src/content/alumni-real.ts): the strongest career switches with
   complete data and a clean cut-out. Order = order in the hero marquee and polaroid strip. */
const FEATURED = [
    "khush-narula",
    "kriti-kanchan",
    "vijay-koneri",
    "monalisa-behera",
    "mohammed-adiyan",
    "saraswata-roy",
    "nitesh-kesharwani",
    "chandrika-b-hiremath",
    "sharan-raj",
    "prajwal-nidoni",
    "anishma-k-s",
    "ajith-devadiga",
    "rishi-kumar-singh",
    "kevin-parashar",
    "tanvi-kulkarni",
];
const tileCycle = ["sky", "pink", "yellow", "mint", "lilac", "peach"];
export const featuredAlumni = FEATURED.map((slug) => realAlumni.find((a) => a.slug === slug))
    .filter((a) => !!a && a.complete && a.cutOk && !!a.cut && !!a.now && !!a.previous && a.company !== "Learnbay")
    .map((a, i) => ({
    name: a.name,
    from: a.previous,
    to: a.now,
    employer: a.company ?? undefined,
    linkedin: a.linkedin ?? undefined,
    photo: a.portrait,
    portrait: a.portrait,
    photoTiny: a.avatar,
    cut: a.cut,
    cutSmall: a.cutSmall,
    tile: tileCycle[i % tileCycle.length],
    ratio: a.cutRatio ?? 0.75,
}));
/** Everyone shown in the hero marquee: the verified Figma alumni first, then the real alumni pack. */
export const heroAlumni = [...alumni, ...featuredAlumni];
/** Figma mentors (role, company, years) and the live program-page mentors (company only). */
export const mentorsFigma = [
    { name: "Ananya Krishnan", role: "Staff ML Engineer", company: "Google", years: "12 yrs", tag: "RAG & retrieval systems", photo: fig("mentor-ananya-krishnan.webp"), cut: `${ASSET}/images/people/ananya-krishnan-400.webp`, tile: "lilac" },
    { name: "Rohan Verma", role: "Principal Data Scientist", company: "Amazon", years: "14 yrs", tag: "Forecasting & causal ML", photo: fig("mentor-rohan-verma.webp"), cut: `${ASSET}/images/people/rohan-verma-400.webp`, tile: "yellow" },
    { name: "Sneha Mehta", role: "Senior AI Engineer", company: "Microsoft", years: "9 yrs", tag: "Agentic workflows", photo: fig("mentor-sneha-mehta.webp"), cut: `${ASSET}/images/people/sneha-mehta-400.webp`, tile: "pink" },
];
const CDN = "https://d32and0ii3b8oy.cloudfront.net";
export const mentorsLive = [
    { name: "Disha Jindgar", company: "Walmart", photo: `${CDN}/web/s3_main/mentor-icon-sec.webp`, tile: "sky" },
    { name: "Tammanna V.", company: "Walmart", photo: `${CDN}/web/s3_main/secmentor1.webp`, tile: "mint" },
    { name: "Mohit S.", company: "Kyndryl", photo: `${CDN}/web/s3_main/learnbayMain/mentor-desktop.webp`, tile: "peach" },
    { name: "Pulkit Jain", company: "PayPal", photo: `${CDN}/web/s3_main/learnbayMain/puulkit.webp`, tile: "lilac" },
    { name: "Tripti Jain", company: "Paytm", photo: `${CDN}/web/s3_main/learnbayMain/tripti.webp`, tile: "yellow" },
    { name: "Ankur K.", company: "Walmart", photo: `${CDN}/web/s3_main/learnbayMain/AnkurK.webp`, tile: "pink" },
    { name: "Disha M.", photo: `${CDN}/web/s3_main/mentor-sec-min.webp`, tile: "sand" },
];
/** Two more mentors, shown on every page with mentors (client, 21 Dec 2026: "add these mentors in the mentors capsules in
    all the pages"). Name and company from the client's own file names (D:/Learnbay/Testimonial Images/Mentors); the photos
    sent are the same files. Cropped to head and shoulders, not retouched. */
export const mentorsNew = [
    { name: "Abhishek Gupta", company: "Learnvista", photo: `${ASSET}/images/mentors/abhishek-gupta-320.webp`, tile: "pink" },
    { name: "Spandan Saha", company: "Learnvista", photo: `${ASSET}/images/mentors/spandan-saha-320.webp`, tile: "sky" },
];
/** `m` put into a looping row at `at`, in a colour neither neighbour has */
const place = (row, m, at) => {
    const near = [row[at]?.tile ?? row[0]?.tile, (row[at - 1] ?? row[row.length - 1])?.tile];
    const tile = [m.tile, ...tileCycle].find((t) => !near.includes(t)) ?? m.tile;
    return [...row.slice(0, at), { ...m, tile }, ...row.slice(at)];
};
/** a page's own mentors with the two new ones: in a single row one leads and one comes a little later; two rows get one each */
export const withNewMentors = (list) => place(place(list, mentorsNew[1], 2), mentorsNew[0], 0);
export const rowsWithNewMentors = (rows) => rows.map((row, i) => (mentorsNew[i] ? place(row, mentorsNew[i], 0) : row));
/** Mentors from the client's own pack (D:/Learnbay/Testimonial Images/Mentors/Mentors.zip, 9 Dec 2026): name and company
    from the file names (both Data Scientists); photos cropped to head and shoulders in public/images/mentors. FDE V4 for
    now. The mentor pills show the company only, no role, and the short company name (client, 9 Dec 2026: "only shows
    their company, not the role ... just show Learnbay or Learnvista"). */
export const mentorsPack = [
    { name: "Swetha Pattar", company: "Learnvista", photo: `${ASSET}/images/mentors/swetha-pattar-320.webp`, tile: "yellow" },
    { name: "Afreen Fathima", company: "Landmark Group", photo: `${ASSET}/images/mentors/afreen-fathima-320.webp`, tile: "mint" },
    ...mentorsNew,
];
export const polaroids = [
    ...alumni.map((a) => ({ name: a.name, caption: `${a.from} → ${a.to}${a.employer ? ` · ${a.employer}` : ""}`, src: a.photo.replace(/\.webp$/, "-440.webp"), crop: "photo", href: a.linkedin ?? "/reviews", company: a.employer, logo: companyLogo(a.employer) })),
    ...featuredAlumni.map((a) => ({
        name: a.name,
        caption: `${a.from} → ${a.to}${a.employer ? ` · ${a.employer}` : ""}`,
        src: a.portrait,
        crop: "photo",
        href: a.linkedin ?? "/reviews",
        company: a.employer,
        logo: companyLogo(a.employer),
    })),
    ...stories.cards.map((c) => {
        const [name, ...rest] = c.alt.split(", ");
        const [role, ...org] = rest;
        const company = org.length ? org.join(", ") : undefined;
        return { name, caption: company ? `${role} @${company}` : role, src: c.src, crop: "card", href: "/reviews", video: true, company, logo: companyLogo(company) };
    }),
];
/** one learner from the real alumni pack as a polaroid (their 4:5 portrait, as the featured alumni above), by slug;
 *  for a page that leads its strip with its own field, e.g. the DevOps alumni on the Cloud page (18 Dec 2026) */
export function packPolaroid(slug) {
    const a = realAlumni.find((r) => r.slug === slug);
    if (!a || !a.complete || !a.now || !a.previous)
        return undefined;
    const employer = a.company ?? undefined;
    return { name: a.name, caption: `${a.previous} → ${a.now}${employer ? ` · ${employer}` : ""}`, src: a.portrait, crop: "photo", href: a.linkedin ?? "/reviews", company: employer, logo: companyLogo(employer) };
}
