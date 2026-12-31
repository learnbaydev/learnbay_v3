/**
 * The PDF the "Download Brochure" popup downloads once the form is sent, by page. A page that is not listed keeps the
 * counsellor callback message. The files must be served as attachments (the bucket's /2026/ copies are).
 */
const AI_MASTER = "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/GenAI_and_Agentic_AI_Master_Program_for_Tech_Professionals.pdf";
// the Data Science and GenAI Program brochure (names IBM, like AI_MASTER)
const DS_GENAI = "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Data_Science_and_GenAI_Program.pdf";
export const BROCHURES = {
    "/cloud-and-devops/ai-powered-cloud-devops-masters-certification": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI-Powered_Cloud_DevOps_Engineering_Master_Program.pdf",
    // the 2027 Accelerator brochure replaces the old 12-month PDF under the same name (upload it before deploying)
    "/artificial-intelligence/forward-deployed-engineer-course": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/forward-deployed-engineer-course.pdf",
    // the Hyderabad FDE blog offers the Accelerator brochure too (SEO check row 19, approved 24 Dec 2026)
    "/blogs/best-forward-deployed-engineer-courses-in-hyderabad": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/forward-deployed-engineer-course.pdf",
    // the 10-month Career Transition brochure (24 Dec 2026; upload it before deploying)
    "/artificial-intelligence/forward-deployed-engineer-course-fde-career-transition": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/forward-deployed-engineer-career-transition-course.pdf",
    // the GenAI and Agentic AI Master Program brochure, as on its program page. It still names IBM; linked for now
    // (22 Dec 2026) until an IBM-free version is uploaded for these no-IBM pages.
    "/datascience/india/artificial-intelligence-ai-course-training-india": AI_MASTER,
    "/datascience/india/artificial-intelligence-ai-course-training-kolkata": AI_MASTER,
    "/blogs/best-ai-courses-in-hyderabad": AI_MASTER,
    "/blogs/best-ai-courses-in-mumbai": AI_MASTER,
    // SEO check, 24 Dec 2026: these buttons took the lead but gave no PDF
    "/datascience/chennai/artificial-intelligence-ai-course-training-chennai": AI_MASTER,
    "/blogs/best-data-science-course-in-mumbai": DS_GENAI,
    "/blogs/best-data-science-course-in-chennai": DS_GENAI,
    "/datascience/india/data-science-course-training-in-coimbatore": DS_GENAI,
    "/datascience/india/data-science-course-training-in-indore": DS_GENAI,
    // SEO check, 30 Dec 2026: the same missing PDF on these pages
    "/blogs/best-data-science-course-in-delhi": DS_GENAI,
    "/datascience/india/data-science-course-training-in-patna": DS_GENAI,
    "/datascience/india/data-science-course-training-in-kochi": DS_GENAI,
    "/datascience/india/data-science-course-training-in-noida": DS_GENAI,
    "/datascience/bangalore/data-science-course-training-in-marathahalli": DS_GENAI,
    // 28 to 31 Dec 2026: no-IBM pages; the brochure still names IBM, linked for now as on the DS blogs above
    "/datascience/india/data-science-course-training-in-lucknow": DS_GENAI,
    "/datascience/india/data-science-course-training-in-chandigarh": DS_GENAI,
    "/datascience/india/data-science-course-training-in-ahmedabad": DS_GENAI,
    "/datascience/india/data-science-course-training-in-dehradun": DS_GENAI,
    // the Cloud & DevOps role pages (22 Dec 2026): each role's 2027 brochure, uploaded 22 Dec under the same names; each
    // career guide offers its own role's brochure
    "/cloud-and-devops/cloud-computing-and-devops-for-network-professionals": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_Network_Professionals.pdf",
    "/blogs/network-engineer-to-cloud-engineer": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_Network_Professionals.pdf",
    "/cloud-and-devops/cloud-computing-and-devops-for-qa-and-software-test-engineers": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_QA.pdf",
    "/blogs/qa-to-devops-engineer": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_QA.pdf",
    "/cloud-and-devops/cloud-computing-and-devops-for-database-administrators": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_DBA_Professionals.pdf",
    "/blogs/dba-to-cloud-engineer": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_DBA_Professionals.pdf",
    "/cloud-and-devops/cloud-computing-and-devops-for-system-administrators": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_System_Admin_Professionals.pdf",
    "/blogs/sysadmin-to-devops-engineer": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_System_Admin_Professionals.pdf",
    "/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_ITS_and_ITOps_Professionals.pdf",
    "/blogs/it-support-to-cloud-engineer": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Cloud_and_Devops_Engineering_For_ITS_and_ITOps_Professionals.pdf",
    // the Advanced program: its 2027 brochure (190+ hours, INR 70,000) replaces the 19 Oct file under the same name (upload
    // it before deploying; 24 Dec 2026)
    "/cloud-and-devops/advanced-cloud-computing-and-devops-program": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Advanced_Cloud_and_Devops_Program.pdf",
    // the 13 program pages of the 2027 release: each program's own brochure (client zip, 31 Dec 2026; upload before deploying)
    "/ai-engineering-master-program": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_Engineering_with_GenAI_and_Agentic_AI_2027.pdf",
    "/datascience/advance-data-science-certification-courses": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_Data_Professionals_2027.pdf",
    "/datascience/data-science-and-ai-master-certification-program": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Data_Science_with_GenAI_and_Agentic_AI_2027.pdf",
    "/artificial-intelligence/generative-ai-analytics-course": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Data_and_Business_Analytics_with_GenAI_2027.pdf",
    "/genai-and-agentic-ai-master-program": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/GenAI_and_Agentic_AI_Master_Program_2027.pdf",
    "/genai-agentic-ai-managers-leaders": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_Managers_and_Leaders_2027.pdf",
    "/artificial-intelligence/applied-ai-practitioner-program": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/Applied_AI_Practitioner_2027.pdf",
    "/ai-course-for-hr-professionals": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_HR_Professionals_2027.pdf",
    "/ai-course-for-marketing-professionals": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_Marketing_Professionals_2027.pdf",
    "/ai-course-for-bfsi-professionals": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_BFSI_Professionals_2027.pdf",
    "/ai-course-for-healthcare-professionals": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_Healthcare_Professionals_2027.pdf",
    "/ai-course-for-manufacturing-and-supply-chain": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_for_Manufacturing_and_Supply_Chain_2027.pdf",
    "/ai-security-and-governance-course": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI_Security_and_Governance_2027.pdf",
};
