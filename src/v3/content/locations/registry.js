/* learnbay_v3 port: the source registry (one entry per live city page) is trimmed to the pages the v3 design
   needs, so no other page's JSON ships: the Bangalore AI page (also the base of the Bangalore and India FDE
   pages) the Hyderabad AI page (the base of the Hyderabad FDE page, 7 Dec 2026) and the Pune AI page (the base of the
   Pune FDE page, 8 Dec 2026), the Delhi AI page (the base of the Delhi FDE page, 10 Dec 2026)
   and the Chennai AI page (the base of the Chennai FDE page, 11 Dec 2026). */
import bangaloreAi from "./data/datascience__bangalore__artificial-intelligence-ai-course-training-bangalore.json";
import hyderabadAi from "./data/datascience__hyderabad__artificial-intelligence-ai-course-training-hyderabad.json";
import puneAi from "./data/datascience__pune__artificial-intelligence-ai-course-training-pune.json";
import delhiAi from "./data/datascience__delhi__artificial-intelligence-ai-course-training-delhi.json";
import chennaiAi from "./data/datascience__chennai__artificial-intelligence-ai-course-training-chennai.json";

export const locationIndex = [
    { area: "datascience", place: "bangalore", slug: "artificial-intelligence-ai-course-training-bangalore", load: () => bangaloreAi },
    { area: "datascience", place: "hyderabad", slug: "artificial-intelligence-ai-course-training-hyderabad", load: () => hyderabadAi },
    { area: "datascience", place: "pune", slug: "artificial-intelligence-ai-course-training-pune", load: () => puneAi },
    { area: "datascience", place: "delhi", slug: "artificial-intelligence-ai-course-training-delhi", load: () => delhiAi },
    { area: "datascience", place: "chennai", slug: "artificial-intelligence-ai-course-training-chennai", load: () => chennaiAi },
];
