/* learnbay_v3 port: only the Bangalore AI city page is served from the v3 design. The source registry
   (one entry per live city page) is trimmed to that page so no other page's JSON ships. */
import bangaloreAi from "./data/datascience__bangalore__artificial-intelligence-ai-course-training-bangalore.json";

export const locationIndex = [
    { area: "datascience", place: "bangalore", slug: "artificial-intelligence-ai-course-training-bangalore", load: () => bangaloreAi },
];
