import { a, checklist, cite, ext, h2, p, quick, retargeted, table } from "./kit";
/**
 * /blogs/how-to-choose-the-right-data-science-program-for-your-career-goals, retargeted to "how to choose a data
 * science course" as a checklist (Blogs sheet #14). Never "best": /blogs/best-data-science-course-in-india owns it,
 * and /blogs/data-science-course-fees-in-india owns "data science course fees", so both leave the keywords.
 * Program facts from src/content/locations/course-city/course-ds.ts via the course-blog brief. Sources read
 * 9 Dec 2026: US BLS Occupational Outlook Handbook, data scientists (modified 30 Nov 2026); World Economic
 * Forum, Future of Jobs Report 2025, skills outlook.
 * 10 Dec 2026 audit pass: meta cut to 149 characters; IIT Patna removed from the program's credentials row (client
 * rule: the DS program is certified with IBM only) and the program named with its partner; the added text reworded
 * so it shares less phrasing with the AI-course checklist blog and has 25%+ transition sentences.
 * 10 Dec 2026 AEO/GEO pass, sources read 10 Dec 2026: Stack Overflow 2026 Developer Survey results (stackoverflow.blog,
 * 6 Oct 2026: "a large majority (79%) want to upskill their AI game"; "52% of people are still learning new coding
 * skills"); Stanford HAI 2026 AI Index report page ("Organizational adoption reached 88%", released 13 Apr 2026).
 * Six long published paragraphs split at sentence ends (same words).
 */
const SO = `(${ext("https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/", "Stack Overflow, Oct 2026")})`;
const HAI = `(${ext("https://hai.stanford.edu/ai-index/2026-ai-index-report", "Stanford HAI, Apr 2026")})`;
/** 10 Dec 2026 paragraph pass (60-word cap): each marker starts a new paragraph; same words, nothing cut */
const SPLITS = [
    "Choosing the right <strong>data science course online</strong>",
    "This type of learning environment is most preferable",
    "Learners in hybrid classes learn",
    "But better to enroll in a course that certifies",
    "But remember that you need to learn it one at a time.",
    "Therefore, one should carefully select the program.",
];
const splitParas = (bs) => bs.flatMap((b) => {
    if (b.type !== "p")
        return [b];
    const cuts = SPLITS.map((m) => b.html.indexOf(m)).filter((i) => i > 0).sort((x, y) => x - y);
    return cuts.length ? [0, ...cuts].map((s, k) => ({ ...b, html: b.html.slice(s, cuts[k]).trim() })) : [b];
});
const INDIA_BLOG = "/blogs/best-data-science-course-in-india";
const FEES = "/blogs/data-science-course-fees-in-india";
const DS_INDIA = "/datascience/data-science-course-training-in-india";
const DS_PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
export function retarget(art) {
    const r = retargeted(art, {
        title: "How to Choose a Data Science Course: 10-Point Checklist",
        h1: "How to Choose a Data Science Course: A Checklist for Your Career Goals",
        description: "How to choose a data science course in 10 checks: your goal, syllabus, live hours, projects, mentors, certificates, career support, cost and reviews.",
        keywords: "how to choose a data science course, how to choose a data science program, data science course checklist, choosing a data science course, data science courses online, online data science course, data science program, data science skills, data science jobs in india, data science with generative ai course",
        standfirst: "A practical checklist for choosing a data science course: start from your career goal, then test the syllabus, live teaching, projects, credentials, career support and cost before you pay.",
        lead: [
            quick("To choose a data science course, first name your career goal. Then check ten things: syllabus depth, live teaching, real projects, mentors, known certificates, career help, schedule fit, total cost, honest claims and checked learner reviews."),
            table(["Check", "What good looks like"], [
                ["Career goal", "A named target role, such as data analyst, data scientist or ML engineer"],
                ["Syllabus", "Python, SQL, statistics, ML, deep learning and GenAI, in that order"],
                ["Teaching", "Published live hours, not just recorded videos"],
                ["Projects", "Several real-data projects plus a capstone you can show"],
                ["Credentials", "A certificate from a recognised university or industry body"],
                ["Career support", "Mock interviews, resume reviews and interview referrals, never a job guarantee"],
            ], "How to choose a data science course: quick facts"),
            h2("How to Choose a Data Science Course: The 10-Point Checklist", "Checklist"),
            p("So put every course on your shortlist through the same ten checks. If a course cannot answer one of them clearly, in writing, that silence tells you something."),
            checklist([
                ["Your goal first.", "Name the role and the timeline. A fresher, a working analyst and a software engineer each need a different course."],
                ["Syllabus depth.", "Look for Python, SQL, statistics, machine learning, deep learning and generative AI. Also ask for the hours in each module."],
                ["Live teaching.", "Ask how many hours run live with an instructor. Then ask how doubts get solved between classes."],
                ["Real projects.", "Count the projects built on real or industry datasets. Also ask to see a capstone from a past learner."],
                ["Mentors.", "Check who teaches. Look for working data scientists with named experience, not only video hosts."],
                ["Credentials.", "Prefer certificates from a known university or industry partner. But read exactly what each one certifies."],
                ["Career support.", "Mock interviews, resume reviews and referrals help. However, treat any job guarantee as a warning sign."],
                ["Schedule fit.", "Look for weekend or evening batches and recordings of missed classes. Also check if you can repeat a module."],
                ["Total cost.", "Add GST and the EMI terms to the fee before you compare. Our fee guide breaks this down."],
                ["Reviews.", "Read recent Google and independent reviews. If you can, also talk to two past learners."],
            ]),
            p(`Next, for a side-by-side view of real programs on these checks, read our guide to the ${a(INDIA_BLOG, "best data science course in India")}. Then, for costs, see ${a(FEES, "data science course fees")} in India.`),
            h2("Match the Course Format to Your Career Stage", "Course format"),
            p("The right format depends on where you start. Beginners need structure and the basics. Working people, on the other hand, need live classes that fit a job, and projects close to their own field."),
            table(["Your stage", "What to prioritise", "Format that usually fits"], [
                ["Student or fresher", "Fundamentals, many small projects, internship help", "Structured live course or degree route"],
                ["Working analyst", "ML depth, SQL at scale, a domain capstone", "Live weekend or evening program"],
                ["Software engineer", "Statistics, ML theory, MLOps and GenAI", "Live program with engineering-heavy projects"],
                ["Non-tech professional", "Python from zero, mentoring, a longer timeline", "Live program with a foundation module"],
                ["Exploring only", "Low commitment to test interest", "Short self-paced course first"],
            ], "Which data science course format fits you"),
            h2("Red Flags When Choosing a Data Science Course", "Red flags"),
            p("So walk away, or at least dig deeper, when a data science course shows any of these signs."),
            checklist([
                [null, "A <strong>job guarantee</strong>, or a pay-after-placement deal with pages of fine print.", true],
                [null, "No stated count of <strong>live hours</strong>, or \"live\" sessions that are only doubt clinics.", true],
                [null, "The whole batch builds the <strong>same capstone</strong>, and none of it uses real data.", true],
                [null, "The fee shifts on every sales call, and there is no written fee and EMI split.", true],
                [null, "Placement salary figures that never say how, from how many learners, or when.", true],
                [null, "A 2027 syllabus that still skips generative AI and MLOps.", true],
            ]),
            h2("Why the Choice Matters: The Demand Behind Data Science", "Demand"),
            p(`Data science skills keep rising in value. In fact, the World Economic Forum names AI and big data the fastest-growing skills. Also, employers expect 39% of today's skill sets to change or go out of date by 2030 ${cite("wef")}.`),
            p(`In the US, data scientist jobs are projected to grow 35% from 2025 to 2035, with about 24,800 openings a year ${cite("bls")}. But note these are US market figures, not Learnbay outcomes.`),
            p(`Also, the learning does not stop after one course. In Stack Overflow's 2026 survey, 52% of people were still learning new coding skills, and 79% wanted to upskill in AI ${SO}. Meanwhile, AI adoption by organisations reached 88% in Stanford's 2026 AI Index ${HAI}.`),
            p("So a course built on last decade's syllabus costs you the same months as one that teaches what employers test for today."),
            h2("How Learnbay's Data Science Program Scores on This Checklist", "Learnbay check"),
            p(`Here is how Learnbay's ${a(DS_PROGRAM, "Data Science and GenAI Program")} (Learnbay + IBM) answers the checks above, taken from its program page. Then run every other course on your shortlist through the same rows.`),
            table(["Check", "Data Science and GenAI Program"], [
                ["Duration", "9 months, with a 3-year Flexi Pass to repeat modules"],
                ["Projects", "8 to 15 live industry projects and 2 to 3 capstones"],
                ["Credentials", "IBM certificate and capstone certificate"],
                ["Batch size", "25 seats per batch"],
                ["Fee", "INR 1,20,000 + GST, no-cost EMI over 6, 9 or 12 months"],
                ["Ratings", "4.7 on Google; 35,000+ learners since 2015; 350+ hiring partners"],
            ], "Learnbay Data Science and GenAI Program facts"),
            p(`Also compare it with city and online options on the ${a(DS_INDIA, "data science course in India")} page. Then use the tips below to set your goals.`),
        ],
        faqAdd: [
            {
                q: "How do I choose a data science course?",
                a: "First, name the role you want. Then compare courses on the same ten checks: syllabus, live hours, real projects, mentors, certificates, career help, schedule, total cost, honest claims and checked reviews. Finally, shortlist three and ask each for written answers.",
            },
            {
                q: "What should a good data science course include?",
                a: "It should cover Python, SQL, statistics, machine learning, deep learning and generative AI, taught live with doubt support. Also look for several real-data projects and a capstone you can show employers. A known certificate and steady career help matter too.",
            },
            {
                q: "How long does a data science course take?",
                a: "Short self-paced courses take a few weeks. But job-focused programs for working people usually run 6 to 12 months part-time. For example, Learnbay's Data Science and GenAI Program runs 9 months, with a 3-year Flexi Pass to repeat modules.",
            },
            {
                q: "Should I choose a data science course with a job guarantee?",
                a: "Think twice. Your next job depends on interviews no course controls, so these offers tend to hide tough terms. Instead, look for career help you can check: mock interviews, resume reviews, interview referrals and a hiring-partner list.",
            },
            {
                q: "What are the red flags in a data science course?",
                a: "Watch for job guarantees and no stated live hours. Also be wary of one capstone for the whole batch, a fee that is never written down and salary claims with no method or date. Finally, a syllabus without generative AI or MLOps is out of date.",
            },
        ],
        fix: [
            ["Can I learn data science for free?", "Can I learn data science at no cost?"],
            ["You might find some data science courses for free.", "You might find some data science courses at no cost."],
        ],
    });
    return {
        ...r,
        blocks: splitParas(r.blocks),
        modified: "2026-12-10T00:00:00+05:30",
        related: ["best-data-science-course-in-pune", "will-ai-replace-data-scientists", "ai-jobs-in-india"],
        leads: {
            program: "Data Science and GenAI Program",
            compared: 1,
            heroTitle: "Want a second opinion on your course shortlist?",
            emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
            roi: {
                submit: "Get My Data Science Salary & ROI",
                intent: "ds-salary-roi",
                formLocation: "blog_choose_ds_course_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
                title: "Get your data science salary band and course ROI",
            },
        },
    };
}
