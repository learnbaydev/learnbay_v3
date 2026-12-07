/* learnbay_v3 port: the source registry (one entry per live city page) is trimmed to the pages the v3 design
   needs, so no other page's JSON ships: the Bangalore AI page (also the base of the Bangalore and India FDE
   pages) and the Hyderabad AI page (the base of the Hyderabad FDE page, 7 Dec 2026). */
import bangaloreAi from "./data/datascience__bangalore__artificial-intelligence-ai-course-training-bangalore.json";
import hyderabadAi from "./data/datascience__hyderabad__artificial-intelligence-ai-course-training-hyderabad.json";

export const locationIndex = [
    { area: "datascience", place: "bangalore", slug: "artificial-intelligence-ai-course-training-bangalore", load: () => bangaloreAi },
    { area: "datascience", place: "hyderabad", slug: "artificial-intelligence-ai-course-training-hyderabad", load: () => hyderabadAi },
];
