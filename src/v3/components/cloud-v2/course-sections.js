
/**
 * The course's own content for two FDE sections (client, 15 Dec 2026: "follow the same structure, section, style,
 * section arrangement in all those pages, as same as FDE pages"): the industry projects board and "Learnbay Vs
 * Others". FDE's own copy there is about AI client work and FDE's benefits, so these read the cloud course's data
 * instead. Nothing is added: a fact the course does not state is left out.
 */

/** typing slips in the live project copy (missing spaces); the words are unchanged */
const SLIPS = [
    [/microservicesbased/g, "microservices-based"],
    [/microservices based/g, "microservices-based"],
    [/realtime/g, "real-time"],
    [/ascalable/g, "a scalable"],
    [/CloudBased/g, "Cloud-Based"],
    [/forecastinsurance/g, "forecast insurance"],
    [/onthe /g, "on the "],
    [/provisioning teardown/g, "provisioning and teardown"],
];
const tidy = (s) => SLIPS.reduce((t, [re, to]) => t.replace(re, to), s).trim();

/** the tools line of a project; some live cards label it "Outcome" or "Skills covered", so it is found by content */
const TOOL_LINE = /Jenkins|CloudFormation|Prometheus|Lambda|Docker,/;
const LABEL = /^(?:(?:Objective|Outcome|Tools|Skills covered)\s*:\s*)+/i;
/** tools a project's own sentence names, for cards with no tools line */
const NAMED = ["AWS", "Azure", "GCP", "Terraform", "Kubernetes", "Docker"];

/** "goal · tools · outcome" (the live card's text) as one of the board's briefs */
function brief(p, named) {
    const parts = p.description.split(" · ").map((x) => x.trim()).filter(Boolean);
    const goal = tidy((parts[0] ?? "").replace(LABEL, ""));
    const rest = parts.slice(1);
    const toolLine = rest.find((x) => TOOL_LINE.test(x));
    const outcome = rest.find((x) => x !== toolLine);
    return {
        industry: p.duration ? `${p.duration} project` : "Industry project",
        brands: [],
        title: tidy(p.title),
        brief: goal,
        build: "",
        result: outcome ? tidy(outcome.replace(LABEL, "")) : "",
        stack: toolLine ? toolLine.replace(LABEL, "").split(",").map((t) => t.trim()).filter(Boolean) : named.filter((t) => new RegExp(`\\b${t}\\b`).test(`${p.title} ${p.description}`)),
        proves: ["Project shipped"],
    };
}

export function courseProjects(data, guided, named = NAMED) {
    const coLab = /AI Co-?Lab/i.test(JSON.stringify(data));
    return {
        h2: `Industry Projects: ${guided.replace(/\b[a-z]/g, (c) => c.toUpperCase())}`,
        lede: "Work through industry briefs, each with a clear goal, and keep them for your portfolio.",
        summary: [],
        stages: [{ id: "projects", label: "Industry projects", theme: "", pick: "", items: data.projects.items.map((p) => brief(p, named)) }],
        footnote: coLab ? "Want more on your portfolio? AI Co-Lab and BYOP." : "Need help with a project?",
    };
}

/** FDE's comparison rows, each kept only where this course's data backs our side of it */
export function courseComparison(data) {
    if (data.comparison.rows.length)
        return data.comparison;
    const t = JSON.stringify(data);
    const projectCert = /AI Co-?Lab live start ?up project certificate/i.test(t) ? "AI Co-Lab live startup project certificate"
        : /Project Certificate from IBM/i.test(t) ? "Project Certificate from IBM"
            : /Capstone Project Certificate/i.test(t) ? "Capstone Project Certificate"
                : null;
    const mode = data.hero.facts.find((f) => /format|mode/i.test(f.label))?.value;
    const rows = [
        /3 Years Flexible Sub|Flexible Subscription/i.test(t) && { feature: "Access to Live Classes", ours: "3-Year Flexible Subscription", others: "Usually Limited (6-12 months)" },
        {
            feature: "Class Type",
            ours: /live[^"]{0,30}(class|session|instructor|online)|"Live Online/i.test(t) ? "Live, Instructor-Led" : "Instructor-Led",
            others: "Mostly Recorded Sessions",
        },
        projectCert && { feature: "Project Certificates", ours: projectCert, others: "No project certificate" },
        mode
            ? { feature: "Learning Mode", ours: mode, others: "Primarily Online with larger number of student" }
            : /both classroom and online/i.test(t) && { feature: "Learning Mode", ours: "Classroom and Online", others: "Primarily Online with larger number of student" },
        {
            feature: "Project Mentorship",
            ours: /dedicated project mentor/i.test(t) ? "Dedicated Project Mentor" : /dedicated mentorship/i.test(t) ? "Dedicated Mentorship" : "1:1 Doubt Sessions with Experts",
            others: "General Doubt Sessions or Not at all",
        },
    ].filter(Boolean);
    return { h2: "Learnbay Vs Others", columns: ["Feature", "Learnbay", "Other Program"], rows };
}
