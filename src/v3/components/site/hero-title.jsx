import { Fragment } from "react";

/**
 * A course page's H1 in set lines. Two lines on every screen (client, 15 Dec 2026), except the long names on phones:
 * two lines left those at 17 to 25px, hardly bigger than the points under them, so there they take three (client, the
 * same day: "in phone version ... its difficult to differentiate between heading and pointers, heading must be big and
 * visible"). The words are always V1's H1. Styles: .gv2-title and .ph-br in components/genai-v2/genai-v2.css.
 */

/** where they break on a phone, and the type size, as a share of the text width, at which the longest of
    those lines fits (measured) */
const PHONE = [
    [["AI Powered Cloud and", "DevOps Engineering Masters", "Certification Program"], 0.0761],
    [["Advanced Cloud", "Computing & DevOps", "Certification Program"], 0.0995],
    [["Cloud and DevOps", "Engineering Certification", "for Database Administrators"], 0.0784],
    [["Cloud and DevOps", "Engineering Certification", "for IT Support & IT Operations"], 0.0752],
    [["Cloud and DevOps", "Engineering Certification", "for Network Professionals"], 0.0853],
    [["Cloud and DevOps", "Certification for", "Software Test Engineers"], 0.0912],
    [["Cloud and DevOps", "Engineering Certification", "for System Administrators"], 0.0845],
    [["Generative AI and", "Agentic AI Program For", "Managers and Leaders"], 0.096],
    [["Data Analytics and", "Business Analytics", "with Generative AI"], 0.1189],
    [["Generative AI and Agentic AI", "Master Program", "for Working Professionals"], 0.078],
    [["Generative AI &", "Machine Learning Program", "for Tech Professionals"], 0.0827],
    [["Data Analytics", "Certification Program", "for Non-Tech Professionals"], 0.0812],
    [["Data Science & Generative AI", "Certification Program", "For Managers & Leaders"], 0.0758],
    [["Data Science & Generative AI", "Certification Program", "for BFSI Professionals"], 0.0758],
    [["HR Analytics", "Certification Program", "for Working Professionals"], 0.0865],
    [["Marketing Analytics", "Certification Program", "for Marketing Professionals"], 0.081],
    [["Advanced Data Science", "and GenAI Master", "Certification Program"], 0.092],
    // the longest name of all (the MSc, 17 Dec 2026): four lines, or it would be as small as the points
    [["Master of Science in", "Computer Science with a", "Specialisation Certificate", "in Data Science and AI"], 0.0865],
    // big enough in two lines
    [["Generative AI and Agentic AI", "For Software Developers"], 0.078],
    [["SDE Master Program", "Generative AI and Agentic AI"], 0.078],
    [["Generative AI and Agentic AI", "for Cloud & DevOps"], 0.078],
    [["Certificate in AWS", "Cloud Computing & Devops"], 0.0785],
    [["Advanced Data Science", "and Generative AI Program"], 0.0823],
    [["Best Business Analytics", "Course Training Online"], 0.0942],
];
const phoneOf = (h1) => PHONE.find(([lines]) => lines.join(" ") === h1);

/** for the h1 itself: a long name's phone size */
export function titleProps(h1) {
    const phone = phoneOf(h1);
    return phone ? { className: "ph-title", style: { "--ph-fit": phone[1] } } : { className: "" };
}

/** `lines` apply only while they still say exactly what the H1 says; a changed H1 wraps by itself */
export function TitleLines({ h1, lines }) {
    if (lines.join(" ") !== h1)
        return h1;
    // after how many words a phone breaks the name
    const breaks = new Set();
    let n = 0;
    for (const l of phoneOf(h1)?.[0].slice(0, -1) ?? [])
        breaks.add((n += l.split(" ").length));
    let word = 0;
    return lines.map((line, i) => (<span key={line} className="gv2-h1-line">
      {line.split(" ").map((w, j, all) => {
            word += 1;
            const last = i === lines.length - 1 && j === all.length - 1;
            return (<Fragment key={j}>
            {last ? w : `${w} `}
            {breaks.has(word) ? <br className="ph-br"/> : null}
          </Fragment>);
        })}
    </span>));
}
