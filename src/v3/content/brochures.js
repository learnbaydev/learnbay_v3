/**
 * The PDF the "Download Brochure" popup downloads once the form is sent, by page. A page that is not listed keeps the
 * counsellor callback message. The files must be served as attachments (the bucket's /2026/ copies are).
 */
const AI_MASTER = "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/GenAI_and_Agentic_AI_Master_Program_for_Tech_Professionals.pdf";
export const BROCHURES = {
    "/cloud-and-devops/ai-powered-cloud-devops-masters-certification": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI-Powered_Cloud_DevOps_Engineering_Master_Program.pdf",
    // the 2027 Accelerator brochure replaces the old 12-month PDF under the same name (upload it before deploying)
    "/artificial-intelligence/forward-deployed-engineer-course": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/forward-deployed-engineer-course.pdf",
    // the GenAI and Agentic AI Master Program brochure, as on its program page. It still names IBM; linked for now
    // (22 Dec 2026) until an IBM-free version is uploaded for these no-IBM pages.
    "/datascience/india/artificial-intelligence-ai-course-training-india": AI_MASTER,
    "/datascience/india/artificial-intelligence-ai-course-training-kolkata": AI_MASTER,
    "/blogs/best-ai-courses-in-hyderabad": AI_MASTER,
};
