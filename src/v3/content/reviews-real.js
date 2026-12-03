
export const REVIEW_SOURCES = {
    google: { url: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9", rating: "4.7", count: "2,600" },
    courseReport: { url: "https://www.coursereport.com/schools/learnbay", rating: "4.5", count: "164" },
    trustpilot: { url: "https://www.trustpilot.com/review/learnbay.co" },
    mouthshut: { url: "https://www.mouthshut.com/product-reviews/learnbay-reviews-926098882" },
};

/** Order: 4 and 5-star reviews interleaved (never more than two 5s in a row, including the loop back to
 *  the start) and platforms mixed, so the row reads like real feedback rather than a wall of 5.0s. */
export const realReviews = [
    { source: "Google", name: "Waseem Ahmed", initials: "WA", role: "GenAI course learner", stars: 5, date: "2026-11", quote: "Learnbay provides comprehensive and well-structured GenAI courses." },
    { source: "Course Report", name: "Vishal Verma", initials: "VV", role: "Verified via LinkedIn · Technical Lead · Gen AI & Agentic AI Master Program", stars: 4, date: "2023-05-28", quote: "The content quality in live classes is very good and provides in-depth knowledge (obviously wherever applicable)." },
    { source: "Trustpilot", name: "Sam Deva Prasanth A", initials: "SP", role: "Learnbay learner", stars: 5, date: "2026-09-22", quote: "I’m happy with my experience with LearnBay. The course content and learning support have been useful for improving my knowledge and skills." },
    { source: "MouthShut", name: "tanisha47", initials: "TA", role: "Learnbay learner", stars: 4, date: "2025-12-06", quote: "The motive behind joining Learnbay was skill enhancement, but later on, the structure of the courses became easy to understand." },
    { source: "Course Report", name: "Satyendra Mishra", initials: "SM", role: "Verified via GitHub · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-16", quote: "It has been a memorable learning experience here. The course is well structured and covers all modules." },
    { source: "Trustpilot", name: "Afreen Fathima", initials: "AF", role: "Advanced Data Science and AI Program", stars: 4, date: "2026-07-28", quote: "I completed the ADVANCED DATA SCIENCE AND AI PROGRAM with Learnbay, and overall, it’s been a very rewarding experience." },
    { source: "Google", name: "Rishikesh Suryawanshi", initials: "RS", role: "Generative AI for Managers program", stars: 5, date: "2026-08", quote: "The course content for the Generative AI for Managers program is well-structured, comprehensive, and aligned with the syllabus." },
    { source: "Course Report", name: "Mayank Ghai", initials: "MG", role: "Verified via GitHub · Data Scientist · Data Science and GenAI Program", stars: 4, date: "2023-09-20", quote: "The curriculum was comprehensive, covering everything from basic statistics and data manipulation to advanced machine learning algorithms and neural networks." },
    { source: "MouthShut", name: "transformedbrain", initials: "TB", role: "AI course learner", stars: 5, date: "2026-10-14", quote: "I had a really good learning experience with Learnbay during my AI course." },
    { source: "Trustpilot", name: "della", initials: "DE", role: "Diploma in Data Science and AI", stars: 4, date: "2025-10-21", quote: "The mentors are knowledgeable and explain complex concepts in an easy-to-understand way." },
    { source: "Course Report", name: "Rajath", initials: "RA", role: "Verified via LinkedIn · Data Analytics Program", stars: 5, date: "2023-01-13", quote: "The course structure helped me bridge the knowledge gap. The weekend mentoring sessions are also exceptional." },
    { source: "Google", name: "Balakumar K", initials: "BK", role: "GenAI learner", stars: 5, date: "2026-09", quote: "I highly recommend Learnbay Learning Institute!" },
    { source: "Course Report", name: "Anand Vaidya", initials: "AV", role: "Verified via GitHub · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-05-19", quote: "It has the best data science courses for non-tech professionals like me who want to upgrade their skills." },
    { source: "MouthShut", name: "nishuk2120", initials: "NK", role: "Generative AI and Agentic AI programs", stars: 5, date: "2026-09-25", quote: "My experience so far is good, I have completed Python, GenAI & AgenticAI and 2 projects on AI." },
    { source: "Trustpilot", name: "Yash Poojary", initials: "YP", role: "Online class learner", stars: 4, date: "2026-09-24", quote: "It was a good experience in online class" },
    { source: "Course Report", name: "Jithin Jyodish", initials: "JJ", role: "Verified via LinkedIn · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-16", quote: "I must say it was a smooth experience especially for someone with little to no coding experience." },
    { source: "Google", name: "Brunda M", initials: "BM", role: "Cloud & DevOps program", stars: 5, date: "2026-09", quote: "The curriculum is well-structured, practical, and helpful for building industry-relevant skills." },
    { source: "Course Report", name: "Shubham kumar", initials: "SK", role: "Verified via LinkedIn · Data Analyst · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-01-23", quote: "Here you will learn from scratch, no matter what your background is, if you just follow the classes of Learnbay with consistency, you will make it." },
    { source: "Trustpilot", name: "Ashish Anand", initials: "AA", role: "Learnbay learner", stars: 5, date: "2025-10-21", quote: "The course structure is really great and the instructors are also really good." },
    { source: "Course Report", name: "Jayant Sengupta", initials: "JS", role: "Verified via GitHub · Data Analytics Program", stars: 4, date: "2023-01-20", quote: "This is a good institute for learning Data Science and Artificial Intelligence." },
    { source: "Course Report", name: "Ashish Som", initials: "AS", role: "Verified via LinkedIn · Data Scientist · Advance Data Science and GenAI Master Program", stars: 5, date: "2022-05-25", quote: "They cover every topic and subject required for the job ready data scientist with number of case studies and projects from different domains." },
];
