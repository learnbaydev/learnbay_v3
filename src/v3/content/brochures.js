/**
 * The PDF the "Download Brochure" popup downloads once the form is sent, by page. A page that is not listed keeps the
 * counsellor callback message. The files must be served as attachments (the bucket's /2026/ copies are).
 */
export const BROCHURES = {
    "/cloud-and-devops/ai-powered-cloud-devops-masters-certification": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/AI-Powered_Cloud_DevOps_Engineering_Master_Program.pdf",
    // the 2027 Accelerator brochure replaces the old 12-month PDF under the same name (upload it before deploying)
    "/artificial-intelligence/forward-deployed-engineer-course": "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/2026/forward-deployed-engineer-course.pdf",
};
