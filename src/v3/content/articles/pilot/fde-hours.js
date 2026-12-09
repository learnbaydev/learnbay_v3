import { h2, quick } from "./fde-blog-kit";

export const HOURS = {
    Learnbay: {
        length: "12 months",
        live: "400+ hours, all live: Monday to Thursday 8:00-10:30 PM (about 10 hours a week) or Saturday and Sunday 8:00 AM-12:00 PM (about 8 hours)",
        delivery: "Live, instructor-led; a missed topic can be retaken in a later live batch (3-year Flexi Pass)",
        forWhom: "IT professionals with 1+ year of hands-on coding",
        check: "Either timetable gives more than 400 live hours in a year, with 350+ hours of project work on top",
    },
    /* ---------- national online programs ---------- */
    "upGrad + IIIT Bangalore": {
        length: "6 months (25 weeks)",
        live: "\"120+ hours of learning\"; the live share and the timetable are not published",
        delivery: "Online, plus one mandatory campus day at IIIT Bangalore",
        forWhom: "Graduates in any discipline with 50%+; no experience or coding requirement stated",
        check: "120 hours over 25 weeks averages under 5 hours a week, counting every kind of learning",
    },
    Scaler: {
        length: "12 months (the FAQ says the curriculum ends in 6-9 months, then placement)",
        live: "197 live sessions; session length is not published, so the hours cannot be worked out",
        delivery: "All sessions live and recorded",
        forWhom: "Working engineers; the FAQ advises newcomers to build software foundations first",
        check: "56 of the 197 sessions are electives, so the core is 141 sessions",
    },
    "Interview Kickstart": {
        length: "23 weeks",
        live: "No live-hour figure; \"10-12 hours per week\" of total effort (about 230-276 hours)",
        delivery: "Live and recorded, plus self-paced content",
        forWhom: "Working engineers and customer-facing engineers; no AI or ML needed",
        check: "5 of the 23 weeks are FDE-specific and 6 go to interview preparation",
    },
    "HCL GUVI": {
        length: "Not stated",
        live: "70 hours of live classes across 10 modules (from the page's metadata)",
        delivery: "Live online",
        forWhom: "Working tech professionals; no prerequisite stated",
        check: "About 7 live hours per module",
    },
    "Varsity + IIT Delhi CEP": {
        length: "6 months",
        live: "76 live hours out of 145 (the other 69 are replays, reading, lab and capstone)",
        delivery: "Live online at weekends, optional campus visit",
        forWhom: "Graduates who code in any language; students and working professionals",
        check: "About 3 live hours a week across the 6 months",
    },
    "IIT Delhi CEP Gen AI + FDE": {
        length: "6 months",
        live: "\"100+ live learning hours\"; classes run on Sundays, 10:00 AM-1:00 PM",
        delivery: "Live online on Sundays, optional campus immersion",
        forWhom: "Working coders, STEM graduates and final-year students",
        check: "26 Sundays x 3 hours = 78 hours by its timetable; FDE work is a 4-module studio at the end of a Gen AI course",
    },
    "Futurense + IIT Roorkee CEC": {
        length: "3 months",
        live: "\"85 learning hours\"; weekend sessions of 2-3 hours a day",
        delivery: "Live online at weekends (the FAQ also calls it hybrid)",
        forWhom: "Graduates from fresh to 3+ years of experience",
        check: "13 weekends x 4-6 hours = 52-78 live hours by its timetable, so part of the 85 is not live",
    },
    "Futurense + IITM Pravartak": {
        length: "3-4 months",
        live: "About 85 hours; the module hours add up to 85",
        delivery: "Live online at weekends, about 3 hours a day",
        forWhom: "Graduates; freshers eligible, no experience required",
        check: "16 weekends x 5-6 hours = 80-96 hours, in line with the 85 stated",
    },
    "AIIQ Labs": {
        length: "12-16 weeks",
        live: "50 hours of live teaching",
        delivery: "Live online, every session recorded",
        forWhom: "Advanced: working Python, APIs, Git and some delivery experience",
        check: "11 modules in 50 hours, about 4.5 hours a module",
    },
    ADaSci: {
        length: "Self-paced (CFDE Pro: 1 month)",
        live: "None for CFDE: 28 self-paced hours (21 of video, 7 of reading). CFDE Pro: 4-5 Saturdays of 2 hours",
        delivery: "Recorded and self-paced; Pro adds live Saturday sessions",
        forWhom: "All levels; basic Python recommended",
        check: "An exam certification with study material rather than a taught course",
    },
    /* ---------- Bangalore ---------- */
    "Arivu Skills": {
        length: "Given as 6 months, 3 months, 12 weeks and 1 month in different parts of the page",
        live: "\"100 hours over roughly 12 weeks\"; the page also says \"120 sessions\"",
        delivery: "Hybrid: live and recorded",
        forWhom: "2+ years of engineering experience with working Python (on freshers the page says both \"may apply\" and \"not currently\")",
        check: "The page's figures disagree with each other; ask which one applies to your batch",
    },
    ATAS: {
        length: "6 months, including a 2-month internship",
        live: "Not published: no session length or weekly hours",
        delivery: "Online or classroom (Jayanagar)",
        forWhom: "Freshers and experienced; freshers start from Python, Git and Linux basics",
        check: "About 4 months of teaching for 8 modules that run from Python basics to cloud, AI and client work",
    },
    "MNP Technologies": {
        length: "6-7 weeks (weekday) or 8-9 weekends",
        live: "No total stated; by its timetable about 30-70 hours on weekdays (1-2 hours a day) or 32-54 at weekends",
        delivery: "Live classroom or online; the page says \"No pre recorded videos\"",
        forWhom: "Freshers with strong programming fundamentals, and working engineers",
        check: "At most about 70 live hours",
    },
    "Global IT Trainings": {
        length: "Not stated (depends on regular, weekend or fast-track batch)",
        live: "Not stated",
        delivery: "Classroom (Marathahalli) or live online",
        forWhom: "Fresh graduates and working professionals; Python taught from the ground up",
        check: "No duration or hours to compare",
    },
    Incrito: {
        length: "3 months, plus a 2-month internship",
        live: "Not stated; the one timetable shown is a weekday slot of 9:30-11:30 AM",
        delivery: "Classroom (HSR Layout) or live online",
        forWhom: "Engineering students, recent graduates and working engineers",
        check: "About 78-130 hours if that slot runs 3-5 days a week; a morning slot clashes with office hours",
    },
    NobleProg: {
        length: "28 hours (about 4 days)",
        live: "28 hours, in 9:30 AM-4:30 PM sessions",
        delivery: "Live workshop, online or classroom; no recordings or self-paced option",
        forWhom: "Experienced engineers only: Python, cloud and LLM API experience required",
        check: "A corporate workshop for engineers who already know the stack; fine-tuning is excluded",
    },
    /* ---------- Chennai ---------- */
    "Credo Systemz": {
        length: "Not stated",
        live: "\"80+ Hours of Practical Training\"",
        delivery: "Classroom, online, corporate or one-to-one; weekday (Monday-Friday) or weekend batches",
        forWhom: "Freshers and professionals with basic programming",
        check: "No duration or session length, so the 80+ hours cannot be checked against a timetable",
    },
    "SOTT Academy": {
        length: "16 weeks (the three levels add up to 20)",
        live: "98 hours, live and instructor-led; the module hours add up to 98",
        delivery: "Classroom (Arumbakkam) or live online, with recordings for revision",
        forWhom: "Basic IT or programming knowledge; foundations taught",
        check: "About 5-6 live hours a week; the page does not say which of its fees buys the 98 hours",
    },
    /* ---------- Delhi NCR ---------- */
    "NeuraPath Academy": {
        length: "6 months (26 weeks)",
        live: "156 hours: 52 three-hour sessions, every Saturday and Sunday",
        delivery: "Live (Noida classroom, streamed at the same time), every session recorded",
        forWhom: "Beginners from week 1; later entry points for people who already code",
        check: "26 weeks x 2 sessions x 3 hours = 156: the figures add up",
    },
    Uncodemy: {
        length: "5-6 months",
        live: "\"177 learning hours\" and \"100+ live sessions\"; session length not stated",
        delivery: "Live classroom or online, recordings for revision",
        forWhom: "Freshers and working professionals; \"no prior knowledge required\"",
        check: "Batch slots are 1 hour on weekdays and 2 at weekends; a weekend batch gives about 104 hours in 6 months, so the 177 includes work outside class",
    },
    "Coding Blocks": {
        length: "6-8 months",
        live: "Not stated; 76 learning modules",
        delivery: "Classroom or live online",
        forWhom: "Basic programming, ideally Python",
        check: "No session length or frequency, so the hours cannot be worked out",
    },
    AnalytixLabs: {
        length: "1.5 months",
        live: "72 hours in 12 classes",
        delivery: "Live online (INR 20,000) or \"Blended eLearning\" (INR 15,000), which the page does not define",
        forWhom: "People who already build and deploy AI in production",
        check: "72 / 12 = 6 hours a class, about 12 hours a week; these 12 classes cover client delivery, while the build skills sit in a separate 52-class course",
    },
    /* ---------- Pune ---------- */
    "Ethans Tech": {
        length: "6 months",
        live: "Not stated; the page headlines \"Student workload: 700 Hours\", an estimate of a typical learner's total effort, not hours taught",
        delivery: "Hybrid classroom and online, recorded backup classes",
        forWhom: "Freshers and non-coders; Python, APIs, SQL and cloud taught from scratch",
        check: "700 hours over 6 months is about 27 hours a week of total effort; it varies with each learner's pace, so it cannot be compared with teaching hours",
    },
    SevenMentor: {
        length: "12 months",
        live: "Not stated",
        delivery: "Classroom or online",
        forWhom: "Freshers, graduates and non-IT career switchers",
        check: "No hour figure to compare",
    },
    Technogeeks: {
        length: "Not stated (depends on beginner or professional level)",
        live: "Not stated",
        delivery: "Classroom (Aundh) or live online, recordings for 1 year",
        forWhom: "No prerequisite; beginners and non-IT graduates",
        check: "No duration or hours to compare",
    },
    /* ---------- Hyderabad ---------- */
    "IIT Hyderabad": {
        length: "13 weeks",
        live: "72 hours: 24 sessions of a 90-minute lecture plus a 90-minute lab",
        delivery: "Live online at weekends, 3 optional campus days",
        forWhom: "2-5 years of experience; the page says it is \"not a first course in coding\"",
        check: "12 weeks x 2 sessions x 3 hours = 72, half of it lab time",
    },
    "Cloud Soft Solutions": {
        length: "12 weeks",
        live: "120+ hours: 5 two-hour sessions a week",
        delivery: "Classroom (Ameerpet) or live online",
        forWhom: "Freshers with programming basics",
        check: "12 x 5 x 2 = 120, plus 8-10 hours of practice a week, so 18-20 hours a week in all",
    },
    "360DigiTMG": {
        length: "24 weeks plus a self-paced bridge",
        live: "72+ live hours out of 250 in total",
        delivery: "Live online, with a hybrid option in Madhapur",
        forWhom: "2+ years of experience (a bridge track for less)",
        check: "About 70% of the 250 hours is self-study; the page gives 2 and 3 classes a week in different places",
    },
    "FDE Masters": {
        length: "18 weeks (Career) or 10 weeks (Advanced)",
        live: "Career: \"~180 live hours\" and \"~200 lab hours\", Monday to Friday, 2 hours a day",
        delivery: "Classroom (Kukatpally) or online, recorded",
        forWhom: "Career: freshers with basic programming. Advanced: 2-7 years of experience",
        check: "16 teaching weeks x 10 hours = 160 (about 184 with the Friday lab); the 200 lab hours are the learner's own practice, which the Advanced page calls self-paced",
    },
    "Quality Thought": {
        length: "20 weeks",
        live: "Not stated; weekend 2 x 3 hours or weekday 3 x 2 hours a week",
        delivery: "Online, or hybrid at Ameerpet at weekends",
        forWhom: "Working Python and basic SQL; freshers if the fundamentals are strong",
        check: "20 weeks x 6 hours = about 120 live hours, plus 6-10 hours of build work a week",
    },
    "Nexson IT Academy": {
        length: "6 months",
        live: "Not stated; 3 hours a day, six days a week, labs included",
        delivery: "Classroom (Ameerpet, Kukatpally) or live online; a self-paced mode is also sold",
        forWhom: "Freshers and final-year students",
        check: "18 hours a week in all; how much of it is taught is not stated",
    },
    "Next IT Career": {
        length: "120 days",
        live: "96 live hours",
        delivery: "Classroom (Ameerpet), live online or hybrid; recorded",
        forWhom: "Graduates, career restarters and learners from non-IT backgrounds",
        check: "About 5.6 live hours a week on average",
    },
    CodeBegun: {
        length: "24 weeks",
        live: "Not stated",
        delivery: "Classroom (Madhapur) or online, live",
        forWhom: "Developers and AI learners; admission by interview",
        check: "No timetable or hours published",
    },
    "The Data School": {
        length: "Not stated",
        live: "Not stated; Monday to Saturday 2-hour morning slots",
        delivery: "Classroom (KPHB), online or hybrid",
        forWhom: "Basic Python recommended",
        check: "12 hours a week in daytime slots; no evening batch is listed",
    },
    "Coding Masters": {
        length: "4-5 months",
        live: "Not stated",
        delivery: "Classroom (Ameerpet) or online, recorded",
        forWhom: "Non-coders accepted; the course starts with Python",
        check: "No timetable or hours published",
    },
    NareshIT: {
        length: "4 months",
        live: "Not stated; batches start at 8:30 PM",
        delivery: "Live online",
        forWhom: "Basic Python required",
        check: "No session length or class days published",
    },
};

const CAPTION = "Read from each official program page on 8 December 2026. Figures in quotes are the page's own words; \"by its timetable\" figures are our arithmetic on the page's own schedule. Labs, self-study, recordings and internships are not counted as live teaching.";

/** the hours table for one blog's PROGRAMS (throws if a program has no entry, so no row goes missing) */
export function hoursTable(programs) {
    return {
        type: "table",
        head: ["Program", "Length", "Live teaching time", "Live or recorded", "Built for", "What the numbers tell you"],
        rows: programs.map((pr) => {
            const h = HOURS[pr.short];
            if (!h)
                throw new Error(`fde-hours: no teaching-time entry for "${pr.short}"`);
            return [pr.short, h.length, h.live, h.delivery, h.forWhom, h.check];
        }),
        highlight: [0],
        caption: CAPTION,
    };
}

/** heading, quick answer, table and the blog's own paragraphs */
export function teachingTime(programs, o) {
    return [h2(o.heading, "Teaching time"), quick(o.quickHtml), hoursTable(programs), ...o.after];
}
