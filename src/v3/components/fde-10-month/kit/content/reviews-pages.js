// Private copy for the FDE Career Transition page (22 Dec 2026), from src/content/reviews-pages.ts: this branch's own copy serves its other pages unchanged.
import { moreReviews, realReviews } from "@/v3/content/reviews-real";
/**
 * Each course page's own written reviews (client, 15 Dec 2026: "in all the pages use different, 4, 4.5, and 5 star rating
 * reviews, use real reviews ... some good reviews can be repeat, but only some").
 *
 * `newReviews`: more real 4 and 5-star reviews, read on Google, MouthShut, Trustpilot and Course Report on 15 Dec 2026.
 * Same rules as reviews-real.ts: one or two sentences of the reviewer's own words, unedited; the name as the platform shows
 * it; `stars` is that reviewer's own score. Google, MouthShut, Trustpilot and Course Report score in whole stars; the only
 * 4.5 found anywhere is one SwitchUp review, so no other card says 4.5. Do not add anything that is not on the source page.
 *
 * `SETS`: page slug -> 8 reviews, as positions in [realReviews, moreReviews, newReviews]. Chosen by course topic, 4 and 5 stars
 * and platforms mixed; a review sits on two pages at most. V1, V2 and V3 of one course share the course's set.
 */
export const newReviews = [
    { source: "Google", name: "Gobind Gupta", initials: "GG", role: "GenAI training", stars: 5, date: "2026-09", quote: "I’m happy to share that I have successfully cracked multiple GenAI role interviews, with a few more final rounds pending." },
    { source: "Google", name: "Tanya Shri", initials: "TS", role: "Learnbay learner", stars: 5, date: "2026-10", quote: "Practical modules have lots of variety and I was given with multiple options from my own domain." },
    { source: "Google", name: "Ranvijay Kaur", initials: "RK", role: "Learnbay learner", stars: 5, date: "2026-08", quote: "Currently in the mid of the course. Happy with the assignment and project work till now." },
    { source: "Google", name: "Rahul Sharma", initials: "RS", role: "Learnbay learner", stars: 5, date: "2026-08", quote: "Trainers are knowledgeable and all have ample years of industry experience. This helped in the practical execution of the project." },
    { source: "Google", name: "Laxmi Pathak", initials: "LP", role: "GenAI course", stars: 5, date: "2026-09", quote: "With their GenAi course and marketing analysis project work I got good growth in my career." },
    { source: "Google", name: "Shiva Harini", initials: "SH", role: "Learnbay learner", stars: 5, date: "2026-11", quote: "The course modules are excellent and the instructors are exceptionally knowledgeable and helpful." },
    { source: "Google", name: "Shubham Mate", initials: "SM", role: "Learnbay learner", stars: 5, date: "2026-11", quote: "Exceptional learning experience and unmatched support!" },
    { source: "Google", name: "Jitender Ratra", initials: "JR", role: "Data Science and Generative AI courses", stars: 5, date: "2025-12", quote: "Both courses are very well structured, with thoughtfully designed modules that cover all essential topics in depth." },
    { source: "Google", name: "Reshma Shaw", initials: "RS", role: "Learnbay learner", stars: 5, date: "2025-12", quote: "A major highlight is the way doubts are addressed with clarity and patience, which helps in building a strong conceptual foundation." },
    { source: "Google", name: "Pihu Mallik", initials: "PM", role: "Cloud and DevOps training with GenAI", stars: 5, date: "2026-08", quote: "I had almost 2 years of experience but was stuck in start up with almost zero growth. Learnbay course helped me to secure my career in an MNC." },
    { source: "Google", name: "Noor Khan", initials: "NK", role: "Applied AI course", stars: 5, date: "2026-10", quote: "Honestly speaking, it’s an awesome course, I have mastered GenAi and got a promotion also in my current organisation." },
    { source: "Google", name: "Pallavi Sai", initials: "PS", role: "GenAI program", stars: 5, date: "2026-03", quote: "The curriculum is well-structured, practical, and keeps pace with real-world industry needs in generative AI." },
    { source: "Google", name: "Ashok Naagar", initials: "AN", role: "Cloud and DevOps course", stars: 5, date: "2026-10", quote: "The course was very rich in trending GenAI modules and due to such advanced learning, I cracked the MNC interview very well. In fact what helped me more is the project experience I got in Learnbay during my course." },
    { source: "Google", name: "Tisha Bhoomi", initials: "TB", role: "Business Analytics course", stars: 5, date: "2026-09", quote: "The learning experience was really smooth and so was the project experience. Got placement within 2 months." },
    { source: "Google", name: "Abhi Verma", initials: "AV", role: "Advanced Data Science and Gen AI course", stars: 5, date: "2026-09", quote: "I had to skip 1 month of classes due to some medical issue, but the Learnbay team helped me by allotting multiple batch classes so that I can recover everything and complete the course on time without stress freely." },
    { source: "Google", name: "Dipali M", initials: "DM", role: "Data Science and Generative AI Master Program", stars: 5, date: "2026-07", quote: "Coming from a non-tech background, the step-by-step curriculum made it easy to grasp complex concepts." },
    { source: "Google", name: "Divya Dev Singh", initials: "DS", role: "Agentic AI Master Certification", stars: 5, date: "2026-10", quote: "The syllabus was completed on time, and looking at my placement experience, I feel the course was worth the money I spent." },
    { source: "Google", name: "Kanika", initials: "KA", role: "Agentic AI master program", stars: 5, date: "2026-08", quote: "The classes were very regular and only two class got rescheduled but that also very well communicated in advance. However, the trainers completed the entire course on time." },
    { source: "Google", name: "Ram Gupta", initials: "RG", role: "Applied AI course", stars: 5, date: "2026-09", quote: "Learnbay's Applied AI course has helped me to get a stable career." },
    { source: "Google", name: "Jogindra Kumar", initials: "JK", role: "Cloud and DevOps course", stars: 5, date: "2026-10", quote: "The Cloud and DevOps course curriculum has the latest GenAI implementations." },
    { source: "Google", name: "Rakesh D", initials: "RD", role: "Generative AI course", stars: 4, date: "2026-08", quote: "Although their python classes are really good and dedicated to non programmer, but having earlier coding experienced helped me to gain a good speed learning." },
    { source: "Google", name: "Sanjay Choudhary", initials: "SC", role: "Data science learner", stars: 5, date: "2026-06", quote: "Working on these real-world datasets gave me practical experience that went far beyond textbook learning." },
    { source: "Google", name: "Naina Gupta", initials: "NG", role: "Learnbay learner", stars: 5, date: "2025-12", quote: "I liked the way of teaching, very easy to understand and also the friendly atmosphere." },
    { source: "MouthShut", name: "rajhanskumarpande", initials: "RA", role: "Applied AI Practitioner Program", stars: 5, date: "2026-10-13", quote: "I had great experience with Learnbay's Applied AI Practitioner Program, the sessions were informative, engaging, & easy to understand. Trainers explained complex concepts clearly & made learning enjoyable." },
    { source: "MouthShut", name: "ayeshaiqbal0082", initials: "AY", role: "Applied AI course", stars: 5, date: "2026-08-27", quote: "It was really almost zero coding experience. The training was mainly on pre-coded applications, API and the latest AI agents associated." },
    { source: "MouthShut", name: "riyaseth87569", initials: "RI", role: "Applied AI Engineering / Practitioner Program", stars: 4, date: "2026-07-15", quote: "It focuses on functional AI workflows, orchestrating automation tools, and no-code app ecosystems rather than forcing you to write dry technical code from scratch." },
    { source: "Trustpilot", name: "Naresh B G", initials: "NG", role: "Learnbay learner", stars: 5, date: "2024-11-06", quote: "Well structured curriculum, Systematic approach, flexible and support from mentors and coordinators" },
    { source: "Course Report", name: "Zeeshan Mohiyuddin", initials: "ZM", role: "Verified via LinkedIn · Data Analyst · Advance Data Science and GenAI Master Program", stars: 5, date: "2022-05-29", quote: "I come from a non technical background and this course gave me a full understanding right from the basic fundamentals to advance which was need to get a job." },
    { source: "Course Report", name: "Saetu Gigi Philip", initials: "SP", role: "Business Operations Analyst · Advance Data Science and GenAI Master Program", stars: 5, date: "2022-05-30", quote: "The Python coding sessions that were provided at the beginning were extremely helpful for both practicing programmers & beginners alike. The knowledge I have gained through those sessions have helped me a lot in my current job." },
    { source: "Course Report", name: "Sumalata Ladi", initials: "SL", role: "Learnbay learner", stars: 5, date: "2022-05-31", quote: "I got flexibility to attend any batch to understand or revise the concepts." },
    { source: "Course Report", name: "Viren", initials: "VI", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2022-06-01", quote: "I came from a non-technical background and this course gave me a better understanding starting from basics to advanced levels." },
    { source: "Course Report", name: "Charu Pandey", initials: "CP", role: "Advance Data Science and GenAI Master Program", stars: 5, date: "2022-06-07", quote: "Main USP of Learnbay is the real world experience that they bring in their teaching style and Projects." },
    { source: "Course Report", name: "Kumar Atul", initials: "KA", role: "Advance Data Science and GenAI Master Program", stars: 5, date: "2022-06-08", quote: "The practical and real world knowledge from this Data Science masters creates and edge to anyone who is planning a career in Data Science." },
    { source: "Course Report", name: "Dheepak Gnanasekaran", initials: "DG", role: "Learnbay learner", stars: 5, date: "2022-06-09", quote: "For non programming candidate learnbay conducts special class which gives confidence and fundamentals will be get clear with." },
    { source: "Course Report", name: "Rithesh", initials: "RI", role: "Data scientist · Advance Data Science and GenAI Master Program", stars: 5, date: "2022-06-15", quote: "Cracked the interview only with the help of these people..thank you learnbay!!" },
    { source: "Course Report", name: "Mahesh Chavan", initials: "MC", role: "Learnbay learner", stars: 5, date: "2022-07-08", quote: "I like the course structure, best part of the tutors are sharing real time project experience with student and explaining the same concept again and again which makes easier for the people who are coming from non technical background." },
    { source: "Course Report", name: "Tanurima", initials: "TA", role: "Data analyst", stars: 4, date: "2022-08-08", quote: "All the instructors and members of learnbay are very cooperative and helpful." },
    { source: "Course Report", name: "Kiran Bagadhi", initials: "KB", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-11", quote: "They have very good and experienced Instructors working in various reputed sectors. Learnbay team is always there to support students." },
    { source: "Course Report", name: "Saumya arya", initials: "SA", role: "Student · Data Analytics Program", stars: 5, date: "2023-01-11", quote: "Curriculum is well designed and well structured. The faculty here is experienced and they explain each and everything in detail." },
    { source: "Course Report", name: "Yash Shrivastava", initials: "YS", role: "Graduate · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-12", quote: "Project sessions are very helpful and regular assignments helps you in revising the topic very easily." },
    { source: "Course Report", name: "Shivam Sharma", initials: "SS", role: "System Engineer · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-12", quote: "Overall it is a well rounded courses focusing on every aspect required to be a data scientist." },
    { source: "Course Report", name: "Daniyal Doola", initials: "DD", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-01-13", quote: "Providing with the IBM certification and upskilling my skills, I can say Learnbay serves as a best platform if one wants to learn new things, especially, if they want to switch fields." },
    { source: "Course Report", name: "Nikhil Goyal", initials: "NG", role: "Verified via GitHub · SDE-2 at Amazon", stars: 5, date: "2023-01-13", quote: "I feel much more confident in solving and approaching DSA problems now. Also the course content is really well structured." },
    { source: "Course Report", name: "VIVEK H M", initials: "VM", role: "Verified via LinkedIn · Analyst · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-13", quote: "The Program Syllabus is well structured since it covers a wide range of program modules and tools." },
    { source: "Course Report", name: "Dogiparthi Haritha", initials: "DH", role: "Software Engineer · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-13", quote: "It was a great experience to learn new technologies and instructors were ready to clarify any kind of doubts." },
    { source: "Course Report", name: "Aditi Bishnoi", initials: "AB", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-13", quote: "The mentors have given layman approach towards teaching for Non-IT background students which is laudable." },
    { source: "Course Report", name: "Himani Tiwary", initials: "HT", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-13", quote: "The instructors are knowledgeable, experienced and have a lot of patience. All the doubts and questions are answered in a very satisfactory manner." },
    { source: "Course Report", name: "Nagalakshmi chavali", initials: "NC", role: "Statistics Subject expert international · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-13", quote: "It has all the flexibilities that a student needs to excel the course." },
    { source: "Course Report", name: "Manthan Nimbalkar", initials: "MN", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-13", quote: "I am from non technical background still it found easy to understand. Everyone is helpful, and supportive." },
    { source: "Course Report", name: "Chandana B S", initials: "CS", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-13", quote: "They won't hurry up with the course to complete it and give numerous flexibility in the course completion cycle." },
    { source: "Course Report", name: "Prakash Muthukumar", initials: "PM", role: "Verified via LinkedIn · Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-15", quote: "Looking forward to enrich my knowledge through their program and also their flexiblity of batch change is one of the major highlights as it allows the students to attend the classes as per their convenience." },
    { source: "Course Report", name: "Meet Thakkar", initials: "MT", role: "Graduate · Data Analytics Program", stars: 5, date: "2023-01-16", quote: "Their curriculum covers theoretical as well as practical approaches." },
    { source: "Course Report", name: "Amit patel", initials: "AP", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-01-16", quote: "Great faculty clears every doubt they have experienced faculty,they provide assistance how to prepare your resume prepare you for the interview provide job assistance." },
    { source: "Course Report", name: "Gaurav Agrawal", initials: "GA", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-16", quote: "The assignments are challenging but provided a great opportunity to apply the concepts learned in class." },
    { source: "Course Report", name: "Anand Kumar", initials: "AK", role: "Verified via LinkedIn · Student · Data Analytics Program", stars: 5, date: "2023-01-16", quote: "Learnbay provides all the training resources too which is benefiting us students a lot." },
    { source: "Course Report", name: "Sreekanth Pitta", initials: "SP", role: "Student", stars: 4, date: "2023-01-17", quote: "The way the course is divided into different modules is excellent, it starts from the fundamental level to the advance level in an easy and understandable way." },
    { source: "Course Report", name: "Sreelakshmi T M", initials: "SM", role: "Student · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-01-18", quote: "We can clarify the doubts in the class itself or in the one on one sessions or through direct contact with the trainer." },
    { source: "Course Report", name: "Shweta Sukhija", initials: "SS", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-19", quote: "They also provide hands-on experience with real-world data and tools commonly used in the field." },
    { source: "Course Report", name: "Anjali Saxena", initials: "AS", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-19", quote: "I have successfully finished and passed my learnbay's python for data science course" },
    { source: "Course Report", name: "DARSHAN H S", initials: "DS", role: "Graduate · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-19", quote: "The instructors have In-depth knowledge of various technologies." },
    { source: "Course Report", name: "Riya Tayal", initials: "RT", role: "Student · Gen AI & Agentic AI Master Program", stars: 5, date: "2023-01-19", quote: "I come from a non tech background but learnbay made everything easy." },
    { source: "Course Report", name: "B Venkatesh", initials: "BV", role: "Graduate · Data Analytics Program", stars: 4, date: "2023-01-21", quote: "There are many hands on assignments in the curriculum." },
    { source: "Course Report", name: "Vidhya Bharathi S", initials: "VS", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-23", quote: "I am from a Non IT background yet found it easy to understand things." },
    { source: "Course Report", name: "Harini", initials: "HA", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-23", quote: "Project sessions are more informative. Study timings are more flexible." },
    { source: "Course Report", name: "Jagdeesh", initials: "JA", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-01-23", quote: "Concepts are explained by working professionals from Data analytics Industry with real time scenarios and use cases." },
    { source: "Course Report", name: "Shashi Kumari", initials: "SK", role: "Student · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-01-23", quote: "The trainers are well versed with their subjects who help in clarifying each and every doubt patiently." },
    { source: "Course Report", name: "Atul Kushwaha", initials: "AK", role: "Verified via LinkedIn · Student", stars: 4, date: "2023-01-29", quote: "All the instructors here are well knowledgeable, experienced and supportive." },
    { source: "Course Report", name: "Rishikesh Tripathy", initials: "RT", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-03-27", quote: "The syllabus is very detailed and the instructors are top notch. Session recordings and course materials are timely provided and easily accessible." },
    { source: "Course Report", name: "Tarun Gehani", initials: "TG", role: "Student · Data Analytics Program", stars: 5, date: "2023-03-30", quote: "It’s been a great ongoing journey and to grasp new knowledge to complete python course and learnbay team and trainers provide good support and being very supportive and flexible to help us even to working professionals." },
    { source: "Course Report", name: "Md Sharjeel", initials: "MS", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-03-31", quote: "All faculties are supportive also every student get individual coordinator, who is ready to solve your every problem instantly." },
    { source: "Course Report", name: "Laxmi Bhandari", initials: "LB", role: "Student · Gen AI & Agentic AI Master Program", stars: 4, date: "2023-03-31", quote: "The class is well-organized and the material is presented in a logical order that made it easy to follow along and understand." },
    { source: "Course Report", name: "Kuldip Goswami", initials: "KG", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-04-11", quote: "Instructors working in industry and have good knowledge of needs of current industry requirements.." },
    { source: "Course Report", name: "Udita Basak", initials: "UB", role: "Student · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-04-12", quote: "This course is extremely informative and helpful." },
    { source: "Course Report", name: "Abhijeet Sinha", initials: "AS", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-04-12", quote: "I think I found Learnbay as great place where my I’m able to crack the interview and place myself." },
    { source: "Course Report", name: "Yashoda Singh", initials: "YS", role: "Student · Advance Data Science and GenAI Master Program", stars: 5, date: "2023-05-15", quote: "The classes were interactive and all the concepts were explained well." },
    { source: "Course Report", name: "Rahul Surve", initials: "RS", role: "Graduate · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-05-17", quote: "Overall experience is good, the instructors have all the python knowledge and has ability clears doubts. Coordinators are also helpful in each and every stage of course." },
    { source: "Course Report", name: "ANIL KUMAR", initials: "AK", role: "Verified via LinkedIn · Student · Advance Data Science and GenAI Master Program", stars: 4, date: "2023-05-18", quote: "Initially, I was little afraid for enrolling this course, but the time passes, I realized that my decision was correct to join a hand with Learnbay." },
    { source: "Course Report", name: "Ankita Sutar", initials: "AS", role: "Graduate", stars: 4, date: "2023-05-18", quote: "A very good platform to learn coding for people from non technical background." },
    { source: "Course Report", name: "Harsha Nandam", initials: "HN", role: "Verified via LinkedIn · Student · Data Analytics Program", stars: 5, date: "2023-05-23", quote: "I would suggest it to anyone who wants to excel in Data career." },
    { source: "Course Report", name: "Ebenezer D", initials: "ED", role: "Student", stars: 5, date: "2023-10-13", quote: "I appreciate the Learnbay team for their flexibility to support individual candidates, and the instructors are very helpful too, very knowledgeable, even during doubt sessions, the instructors are really knowledgeable." },
    { source: "Course Report", name: "Manoj Sharma", initials: "MS", role: "Student · Data Analytics Program", stars: 4, date: "2023-10-19", quote: "Learnbay is a good platform for data analyst and data science where very good faculties and coordinators always support." },
    { source: "Course Report", name: "Debjani Majumder", initials: "DM", role: "Graduate · Data Science and GenAI Program", stars: 5, date: "2023-10-21", quote: "Honestly Learn bay's Data Science Live Course is one of the most systematic, trendy ,and beneficial Course I have come across." },
    { source: "Course Report", name: "Aditya Paul", initials: "AP", role: "Student", stars: 5, date: "2023-10-26", quote: "The overall python training was very Good and My trainer was very supportive, had good knowledge on the subject and was always very helpful in terms of doubt resolution." },
    { source: "Course Report", name: "Monisha Anthony", initials: "MA", role: "Student · Data Science and GenAI Program", stars: 4, date: "2023-10-31", quote: "At the end of each session we will get to ask our doubts. And we will get an assignment after completing each module, which will help us to practice more." },
    { source: "Course Report", name: "Tuhin Rana", initials: "TR", role: "Student · Applied AI Practitioner Program", stars: 4, date: "2026-06-16", quote: "The best part of this course is that it's a almost no coding module." },
    { source: "Course Report", name: "Siddhart", initials: "SI", role: "Graduate", stars: 4, date: "2026-12-02", quote: "It helped me with real-time project and also by utilizing my existing experience. My experience has been good enough with the trainers, back end support as well." },
    { source: "Course Report", name: "Vibilan R", initials: "VR", role: "Forward Deployment Engineer", stars: 5, date: "2026-12-07", quote: "It helped me understand concepts better and improve my skills and facality is very supportive and it helped me lot to get job." },
    { source: "SwitchUp", name: "Dibyendu Porey", initials: "DP", role: "Data Science and AI Foundation Program", stars: 4.5, date: "2022-07-11", quote: "Trainers are also very good, having good knowledge and most importantly having the ability to teach and explain any topic properly with examples." },
];
const ALL = [...realReviews, ...moreReviews, ...newReviews];
const SETS = {
    "home": [129, 60, 82, 29, 5, 128, 85, 54],
    "ai-engineering-master-program": [113, 11, 121, 8, 100, 49, 24, 62],
    "artificial-intelligence/forward-deployed-engineer-course": [108, 9, 110, 58, 30, 79, 101, 72],
    "genai-software-developers": [107, 69, 140, 93, 147, 135, 65, 26],
    "sde-master-program-genai-agentic-ai": [133, 13, 148, 79, 1, 59, 130, 76],
    "applied-ai-practitioner-program": [75, 98, 90, 15, 83, 149, 88, 142],
    "genai-agentic-ai-managers-leaders": [4, 3, 118, 50, 28, 95, 31, 6],
    "genai-agentic-ai-program": [39, 58, 25, 80, 34, 77, 109, 62],
    "genai-and-agentic-ai-master-program": [127, 152, 21, 59, 26, 81, 125, 50],
    "genai-agentic-ai-for-cloud-devops": [96, 18, 34, 77, 148, 13, 17, 0],
    "data-science-genai-program": [123, 64, 7, 146, 5, 97, 55, 145],
    // analytics learners only (Business Analytics, Data Analytics and this course by name)
    "generative-ai-analytics-course": [78, 60, 10, 126, 30, 129, 116, 143],
    "data-science-and-ai-master-certification-program": [86, 19, 143, 53, 12, 105, 56, 20],
    // the MSc page (V2, 17 Dec 2026)
    "data-science-and-ai-masters-in-cs": [96, 33, 29, 38, 121, 64, 43, 115],
    // the other Data Science courses (their V2, 15 Dec 2026)
    "advance-data-science-certification-courses": [36, 20, 72, 105, 37, 86, 139, 134],
    "artificial-intelligence-certification-course": [42, 53, 47, 7, 136, 132, 130, 122],
    "business-analytics-certification-course": [92, 94, 101, 118, 66, 113, 52, 127],
    "data-analytics-certification-course": [103, 119, 145, 133, 17, 43, 80, 95],
    "data-science-ai-for-managers": [45, 28, 6, 102, 40, 111, 114, 51],
    "data-science-certification-courses": [44, 46, 142, 98, 12, 57, 87, 93],
    "data-science-for-bfsi-professional": [99, 55, 117, 32, 97, 110, 106, 35],
    "hr-analytics": [38, 120, 73, 147, 128, 48, 100, 91],
    "marketing-analytics": [69, 67, 123, 131, 140, 144, 54, 41],
    "advanced-cloud-computing-and-devops-program": [16, 136, 63, 111, 66, 150, 2, 27],
    "ai-powered-cloud-devops-masters-certification": [102, 84, 141, 52, 134, 14, 151, 61],
    "aws-cloud-computing-and-devops": [67, 32, 3, 23, 14, 116, 16, 33],
    "cloud-computing-and-devops-certification-program": [104, 61, 115, 73, 137, 84, 27, 144],
    "cloud-computing-and-devops-for-database-administrators": [74, 117, 78, 31, 48, 132, 150, 35],
    "cloud-computing-and-devops-for-it-support-and-it-operations": [138, 152, 10, 70, 131, 74, 126, 57],
    "cloud-computing-and-devops-for-network-professionals": [99, 120, 94, 71, 106, 18, 139, 63],
    "cloud-computing-and-devops-for-qa-and-software-test-engineers": [103, 135, 22, 51, 40, 87, 119, 49],
    "cloud-computing-and-devops-for-system-administrators": [122, 1, 124, 91, 37, 68, 114, 9],
};
/** a page's own hand-picked reviews, by reviewer name (Cloud V3, 18 Dec 2026); an unknown name is a build error */
export const reviewsByName = (names) => names.map((n) => {
    const r = ALL.find((x) => x.name === n);
    if (!r)
        throw new Error(`No real review by "${n}"`);
    return r;
});
/** the page's own reviews; a page without a set keeps the site's original ones */
export const pageReviews = (slug) => SETS[slug]?.map((i) => ALL[i]) ?? realReviews;
