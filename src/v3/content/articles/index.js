/**
 * learnbay_v3 port of the source's article loader. Server-side only: pages/blogs/[slug].js composes the article in
 * getStaticProps and passes it as a prop, so this module (every v3 blog's data) never ships to the browser. Code that
 * runs in the browser imports the slug list from ./slugs.js instead.
 */
import bangaloreAi from "./data/best-ai-courses-in-bangalore-with-placement-assistance.json";
import { unshipped } from "@/v3/content/locations/course-city/unshipped";
import { applyBlogCopy } from "./pilot/bangalore-ai-blog-copy";
import { fdeBangaloreBlog } from "./pilot/bangalore-fde-blog";
import { fdeIndiaBlog } from "./pilot/fde-india-blog";
import { fdeHyderabadBlog } from "./pilot/fde-hyderabad-blog";
import { fdePuneBlog } from "./pilot/fde-pune-blog";
import { fdeDelhiBlog } from "./pilot/fde-delhi-blog";
import { fdeChennaiBlog } from "./pilot/fde-chennai-blog";
import { upgradeComparisonBlog } from "./pilot/comparison-blog-kit";
import { BLOG_SLUG, FDE_BLOG_SLUG, isArticleSlug } from "./slugs";
// release 2026-12-11 (sets blogs-ai, blogs-ds, blogs-da, blogs-genai): the live blogs' data, comparison configs, retargets
import j_eight_most_demanded_data_science_tools from "./data/8-most-demanded-data-science-tools.json";
import j_accelerate_data_science_careers_in_agentic_ai from "./data/accelerate-data-science-careers-in-agentic-ai.json";
import j_agentic_ai_projects_that_get_you_hired from "./data/agentic-ai-projects-that-get-you-hired.json";
import j_agentic_ai_ultimate_guide_to_frameworks_use_cases_and_ethics from "./data/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics.json";
import j_ai_jobs_in_india from "./data/ai-jobs-in-india.json";
import j_best_ai_courses_in_delhi from "./data/best-ai-courses-in-delhi.json";
import j_best_ai_courses_in_india_compared from "./data/best-ai-courses-in-india-compared.json";
import j_best_ai_courses_in_pune from "./data/best-ai-courses-in-pune.json";
import j_best_data_analyst_course_in_pune from "./data/best-data-analyst-course-in-pune.json";
import j_best_data_analytics_course_in_bangalore from "./data/best-data-analytics-course-in-bangalore.json";
import j_best_data_analytics_course_in_india from "./data/best-data-analytics-course-in-india.json";
import j_best_data_science_course_in_hyderabad from "./data/best-data-science-course-in-hyderabad.json";
import j_best_data_science_course_in_india from "./data/best-data-science-course-in-india.json";
import j_best_data_science_course_in_pune from "./data/best-data-science-course-in-pune.json";
import j_best_domains_for_data_science_and_ai from "./data/best-domains-for-data-science-and-ai.json";
import j_best_generative_ai_agentic_ai_courses from "./data/best-generative-ai-agentic-ai-courses.json";
import j_data_analyst_course_fee_guide from "./data/data-analyst-course-fee-guide.json";
import j_data_science_roadmap_beginner_to_specialist from "./data/data-science-roadmap-beginner-to-specialist.json";
import j_generative_ai_complete_guide from "./data/generative-ai-complete-guide.json";
import j_how_to_choose_best_ai_course_in_india_with_placement from "./data/how-to-choose-best-ai-course-in-india-with-placement.json";
import j_how_to_choose_the_right_data_science_program_for_your_career_goals from "./data/how-to-choose-the-right-data-science-program-for-your-career-goals.json";
import j_impact_of_ai_on_indias_job_market from "./data/impact-of-ai-on-indias-job-market.json";
import j_latest_data_science_trends from "./data/latest-data-science-trends.json";
import j_step_by_step_generative_ai_learning_path from "./data/step-by-step-generative-ai-learning-path.json";
import j_top_ai_trends from "./data/top-ai-trends.json";
import j_top_courses_in_ai_cybersecurity_data_science_ml from "./data/top-courses-in-ai-cybersecurity-data-science-ml.json";
import j_top_generative_ai_skills_to_get_hired from "./data/top-generative-ai-skills-to-get-hired.json";
import j_top_indian_women_in_ai_global_impact from "./data/top-indian-women-in-ai-global-impact.json";
import j_will_ai_replace_data_scientists from "./data/will-ai-replace-data-scientists.json";
import { COMPARE_AI_DELHI } from "./pilot/compare-ai-delhi";
import { COMPARE_AI_PUNE } from "./pilot/compare-ai-pune";
import { COMPARE_AI_INDIA } from "./pilot/compare-ai-india";
import { COMPARE_DS_PUNE } from "./pilot/compare-ds-pune";
import { COMPARE_DS_HYDERABAD } from "./pilot/compare-ds-hyderabad";
import { COMPARE_DS_INDIA } from "./pilot/compare-ds-india";
import { COMPARE_DA_PUNE } from "./pilot/compare-da-pune";
import { COMPARE_DA_BANGALORE } from "./pilot/compare-da-bangalore";
import { COMPARE_DA_INDIA } from "./pilot/compare-da-india";
import { COMPARE_AI_GENAI } from "./pilot/compare-ai-genai";
import { retarget as retarget_0 } from "./pilot/retargets/how-to-choose-best-ai-course-in-india-with-placement";
import { retarget as retarget_1 } from "./pilot/retargets/top-courses-in-ai-cybersecurity-data-science-ml";
import { retarget as retarget_2 } from "./pilot/retargets/best-ai-courses-in-delhi";
import { retarget as retarget_3 } from "./pilot/retargets/ai-jobs-in-india";
import { retarget as retarget_4 } from "./pilot/retargets/top-ai-trends";
import { retarget as retarget_5 } from "./pilot/retargets/impact-of-ai-on-indias-job-market";
import { retarget as retarget_6 } from "./pilot/retargets/top-indian-women-in-ai-global-impact";
import { retarget as retarget_7 } from "./pilot/retargets/how-to-choose-the-right-data-science-program-for-your-career-goals";
import { retarget as retarget_8 } from "./pilot/retargets/accelerate-data-science-careers-in-agentic-ai";
import { retarget as retarget_9 } from "./pilot/retargets/best-data-science-course-in-pune";
import { retarget as retarget_10 } from "./pilot/retargets/best-data-science-course-in-hyderabad";
import { retarget as retarget_11 } from "./pilot/retargets/data-science-roadmap-beginner-to-specialist";
import { retarget as retarget_12 } from "./pilot/retargets/8-most-demanded-data-science-tools";
import { retarget as retarget_13 } from "./pilot/retargets/latest-data-science-trends";
import { retarget as retarget_14 } from "./pilot/retargets/best-domains-for-data-science-and-ai";
import { retarget as retarget_15 } from "./pilot/retargets/will-ai-replace-data-scientists";
import { retarget as retarget_16 } from "./pilot/retargets/generative-ai-complete-guide";
import { retarget as retarget_17 } from "./pilot/retargets/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics";
import { retarget as retarget_18 } from "./pilot/retargets/top-generative-ai-skills-to-get-hired";
import { retarget as retarget_19 } from "./pilot/retargets/best-generative-ai-agentic-ai-courses";
import { retarget as retarget_20 } from "./pilot/retargets/step-by-step-generative-ai-learning-path";
import { retarget as retarget_21 } from "./pilot/retargets/agentic-ai-projects-that-get-you-hired";
// the course-city plan's new blogs: 16 Dec 2026, set new-ai-guides
import { article as guide_ai_course_fees_in_india } from "./pilot/course-blogs/ai-course-fees-in-india";
import { article as guide_ai_engineer_salary_in_india } from "./pilot/course-blogs/ai-engineer-salary-in-india";
import { article as guide_ai_projects } from "./pilot/course-blogs/ai-projects";
import { article as guide_ai_vs_machine_learning } from "./pilot/course-blogs/ai-vs-machine-learning";
import { article as guide_how_to_become_an_ai_engineer } from "./pilot/course-blogs/how-to-become-an-ai-engineer";

// 17 Dec 2026, set new-genai-guides
import { article as guide_agentic_ai_vs_generative_ai } from "./pilot/course-blogs/agentic-ai-vs-generative-ai";

// 18 Dec 2026, set new-chennai
import { article as guide_best_ai_courses_in_chennai } from "./pilot/course-blogs/best-ai-courses-in-chennai";
import { article as guide_best_data_science_course_in_chennai } from "./pilot/course-blogs/best-data-science-course-in-chennai";

// 21 Dec 2026, set new-hyderabad
import { article as guide_best_ai_courses_in_hyderabad } from "./pilot/course-blogs/best-ai-courses-in-hyderabad";

// 23 Dec 2026, set new-mumbai
import { article as guide_best_ai_courses_in_mumbai } from "./pilot/course-blogs/best-ai-courses-in-mumbai";
import { article as guide_best_data_science_course_in_mumbai } from "./pilot/course-blogs/best-data-science-course-in-mumbai";

// 24 Dec 2026, set new-ds-guides
import { article as guide_data_science_course_fees_in_india } from "./pilot/course-blogs/data-science-course-fees-in-india";
import { article as guide_data_scientist_salary_in_india } from "./pilot/course-blogs/data-scientist-salary-in-india";
import { article as guide_data_science_projects } from "./pilot/course-blogs/data-science-projects";
import { article as guide_data_science_interview_questions } from "./pilot/course-blogs/data-science-interview-questions";
import { article as guide_data_science_vs_data_analytics } from "./pilot/course-blogs/data-science-vs-data-analytics";

// 26 Dec 2026, set new-delhi
import { article as guide_best_data_science_course_in_delhi } from "./pilot/course-blogs/best-data-science-course-in-delhi";

// 22 Dec 2026, reference CND_OtherPagesANDblogs: the five Cloud & DevOps career-switch guides, one per role course page
import j_network_engineer_to_cloud_engineer from "./data/network-engineer-to-cloud-engineer.json";
import j_qa_to_devops_engineer from "./data/qa-to-devops-engineer.json";
import j_dba_to_cloud_engineer from "./data/dba-to-cloud-engineer.json";
import j_sysadmin_to_devops_engineer from "./data/sysadmin-to-devops-engineer.json";
import j_it_support_to_cloud_engineer from "./data/it-support-to-cloud-engineer.json";
import { CLOUD_GUIDES } from "./pilot/cloud-guides";

// 31 Dec 2026, reference branch A2P2-31-Dec: seven course guides for the 2027 program pages
import j_hr_analytics_course_vs_ai_course_for_hr_professionals from "./data/hr-analytics-course-vs-ai-course-for-hr-professionals.json";
import j_marketing_analytics_course_vs_ai_course_for_marketing from "./data/marketing-analytics-course-vs-ai-course-for-marketing.json";
import j_bfsi_analytics_vs_ai_course_for_banking_and_finance from "./data/bfsi-analytics-vs-ai-course-for-banking-and-finance.json";
import j_advanced_cyber_security_course_vs_ai_security_course from "./data/advanced-cyber-security-course-vs-ai-security-course.json";
import j_masters_in_generative_ai_vs_genai_master_certification from "./data/masters-in-generative-ai-vs-genai-master-certification.json";
import j_best_dsa_course_for_ai_engineers_in_india from "./data/best-dsa-course-for-ai-engineers-in-india.json";
import j_iit_patna_ai_course_guide from "./data/iit-patna-ai-course-guide.json";
import { P27_GUIDE_CONFIGS } from "./pilot/p27-guides";

import { applyYear2027 } from "./year-2027";

export * from "./slugs";

const sources = {
    [BLOG_SLUG]: bangaloreAi,
    [FDE_BLOG_SLUG]: fdeBangaloreBlog,
    "best-forward-deployed-engineer-courses-in-india": fdeIndiaBlog,
    "best-forward-deployed-engineer-courses-in-hyderabad": fdeHyderabadBlog,
    "best-forward-deployed-engineer-courses-in-pune": fdePuneBlog,
    "best-forward-deployed-engineer-courses-in-delhi": fdeDelhiBlog,
    "best-forward-deployed-engineer-courses-in-chennai": fdeChennaiBlog,
    // ---- release 2026-12-11 ----
    "8-most-demanded-data-science-tools": j_eight_most_demanded_data_science_tools,
    "accelerate-data-science-careers-in-agentic-ai": j_accelerate_data_science_careers_in_agentic_ai,
    "agentic-ai-projects-that-get-you-hired": j_agentic_ai_projects_that_get_you_hired,
    "agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": j_agentic_ai_ultimate_guide_to_frameworks_use_cases_and_ethics,
    "ai-jobs-in-india": j_ai_jobs_in_india,
    "best-ai-courses-in-delhi": j_best_ai_courses_in_delhi,
    "best-ai-courses-in-india-compared": j_best_ai_courses_in_india_compared,
    "best-ai-courses-in-pune": j_best_ai_courses_in_pune,
    "best-data-analyst-course-in-pune": j_best_data_analyst_course_in_pune,
    "best-data-analytics-course-in-bangalore": j_best_data_analytics_course_in_bangalore,
    "best-data-analytics-course-in-india": j_best_data_analytics_course_in_india,
    "best-data-science-course-in-hyderabad": j_best_data_science_course_in_hyderabad,
    "best-data-science-course-in-india": j_best_data_science_course_in_india,
    "best-data-science-course-in-pune": j_best_data_science_course_in_pune,
    "best-domains-for-data-science-and-ai": j_best_domains_for_data_science_and_ai,
    "best-generative-ai-agentic-ai-courses": j_best_generative_ai_agentic_ai_courses,
    "data-analyst-course-fee-guide": j_data_analyst_course_fee_guide,
    "data-science-roadmap-beginner-to-specialist": j_data_science_roadmap_beginner_to_specialist,
    "generative-ai-complete-guide": j_generative_ai_complete_guide,
    "how-to-choose-best-ai-course-in-india-with-placement": j_how_to_choose_best_ai_course_in_india_with_placement,
    "how-to-choose-the-right-data-science-program-for-your-career-goals": j_how_to_choose_the_right_data_science_program_for_your_career_goals,
    "impact-of-ai-on-indias-job-market": j_impact_of_ai_on_indias_job_market,
    "latest-data-science-trends": j_latest_data_science_trends,
    "step-by-step-generative-ai-learning-path": j_step_by_step_generative_ai_learning_path,
    "top-ai-trends": j_top_ai_trends,
    "top-courses-in-ai-cybersecurity-data-science-ml": j_top_courses_in_ai_cybersecurity_data_science_ml,
    "top-generative-ai-skills-to-get-hired": j_top_generative_ai_skills_to_get_hired,
    "top-indian-women-in-ai-global-impact": j_top_indian_women_in_ai_global_impact,
    "will-ai-replace-data-scientists": j_will_ai_replace_data_scientists,
    // ---- 16 Dec 2026: set new-ai-guides ----
    "ai-course-fees-in-india": guide_ai_course_fees_in_india,
    "ai-engineer-salary-in-india": guide_ai_engineer_salary_in_india,
    "ai-projects": guide_ai_projects,
    "ai-vs-machine-learning": guide_ai_vs_machine_learning,
    "how-to-become-an-ai-engineer": guide_how_to_become_an_ai_engineer,
    // ---- 17 Dec 2026: set new-genai-guides ----
    "agentic-ai-vs-generative-ai": guide_agentic_ai_vs_generative_ai,
    // ---- 18 Dec 2026: set new-chennai ----
    "best-ai-courses-in-chennai": guide_best_ai_courses_in_chennai,
    "best-data-science-course-in-chennai": guide_best_data_science_course_in_chennai,
    // ---- 21 Dec 2026: set new-hyderabad ----
    "best-ai-courses-in-hyderabad": guide_best_ai_courses_in_hyderabad,
    // ---- 23 Dec 2026: set new-mumbai ----
    "best-ai-courses-in-mumbai": guide_best_ai_courses_in_mumbai,
    "best-data-science-course-in-mumbai": guide_best_data_science_course_in_mumbai,
    // ---- 24 Dec 2026: set new-ds-guides ----
    "data-science-course-fees-in-india": guide_data_science_course_fees_in_india,
    "data-scientist-salary-in-india": guide_data_scientist_salary_in_india,
    "data-science-projects": guide_data_science_projects,
    "data-science-interview-questions": guide_data_science_interview_questions,
    "data-science-vs-data-analytics": guide_data_science_vs_data_analytics,
    // ---- 26 Dec 2026: set new-delhi ----
    "best-data-science-course-in-delhi": guide_best_data_science_course_in_delhi,
    // ---- 22 Dec 2026: the Cloud & DevOps career-switch guides ----
    "network-engineer-to-cloud-engineer": j_network_engineer_to_cloud_engineer,
    "qa-to-devops-engineer": j_qa_to_devops_engineer,
    "dba-to-cloud-engineer": j_dba_to_cloud_engineer,
    "sysadmin-to-devops-engineer": j_sysadmin_to_devops_engineer,
    "it-support-to-cloud-engineer": j_it_support_to_cloud_engineer,
    // ---- 31 Dec 2026: the 2027 program guides ----
    "hr-analytics-course-vs-ai-course-for-hr-professionals": j_hr_analytics_course_vs_ai_course_for_hr_professionals,
    "marketing-analytics-course-vs-ai-course-for-marketing": j_marketing_analytics_course_vs_ai_course_for_marketing,
    "bfsi-analytics-vs-ai-course-for-banking-and-finance": j_bfsi_analytics_vs_ai_course_for_banking_and_finance,
    "advanced-cyber-security-course-vs-ai-security-course": j_advanced_cyber_security_course_vs_ai_security_course,
    "masters-in-generative-ai-vs-genai-master-certification": j_masters_in_generative_ai_vs_genai_master_certification,
    "best-dsa-course-for-ai-engineers-in-india": j_best_dsa_course_for_ai_engineers_in_india,
    "iit-patna-ai-course-guide": j_iit_patna_ai_course_guide,
};

/** release 2026-12-11: the comparison blogs' configs (pilot/comparison-blog-kit.js upgrades the live article) */
const COMPARE_CONFIGS = {
    "best-ai-courses-in-delhi": COMPARE_AI_DELHI,
    "best-ai-courses-in-pune": COMPARE_AI_PUNE,
    "best-ai-courses-in-india-compared": COMPARE_AI_INDIA,
    "best-data-science-course-in-pune": COMPARE_DS_PUNE,
    "best-data-science-course-in-hyderabad": COMPARE_DS_HYDERABAD,
    "best-data-science-course-in-india": COMPARE_DS_INDIA,
    "best-data-analyst-course-in-pune": COMPARE_DA_PUNE,
    "best-data-analytics-course-in-bangalore": COMPARE_DA_BANGALORE,
    "best-data-analytics-course-in-india": COMPARE_DA_INDIA,
    "best-generative-ai-agentic-ai-courses": COMPARE_AI_GENAI,
    // the five Cloud & DevOps career-switch guides take the same template and lead blocks (22 Dec 2026)
    "network-engineer-to-cloud-engineer": CLOUD_GUIDES["network-engineer-to-cloud-engineer"],
    "qa-to-devops-engineer": CLOUD_GUIDES["qa-to-devops-engineer"],
    "dba-to-cloud-engineer": CLOUD_GUIDES["dba-to-cloud-engineer"],
    "sysadmin-to-devops-engineer": CLOUD_GUIDES["sysadmin-to-devops-engineer"],
    "it-support-to-cloud-engineer": CLOUD_GUIDES["it-support-to-cloud-engineer"],
    // the 2027 program guides, same template (31 Dec 2026)
    ...P27_GUIDE_CONFIGS,
};

/** release 2026-12-11: retargets of live blogs, applied after the comparison upgrade (as in the source's getArticle) */
const RETARGETS = {
    "how-to-choose-best-ai-course-in-india-with-placement": retarget_0,
    "top-courses-in-ai-cybersecurity-data-science-ml": retarget_1,
    "best-ai-courses-in-delhi": retarget_2,
    "ai-jobs-in-india": retarget_3,
    "top-ai-trends": retarget_4,
    "impact-of-ai-on-indias-job-market": retarget_5,
    "top-indian-women-in-ai-global-impact": retarget_6,
    "how-to-choose-the-right-data-science-program-for-your-career-goals": retarget_7,
    "accelerate-data-science-careers-in-agentic-ai": retarget_8,
    "best-data-science-course-in-pune": retarget_9,
    "best-data-science-course-in-hyderabad": retarget_10,
    "data-science-roadmap-beginner-to-specialist": retarget_11,
    "8-most-demanded-data-science-tools": retarget_12,
    "latest-data-science-trends": retarget_13,
    "best-domains-for-data-science-and-ai": retarget_14,
    "will-ai-replace-data-scientists": retarget_15,
    "generative-ai-complete-guide": retarget_16,
    "agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": retarget_17,
    "top-generative-ai-skills-to-get-hired": retarget_18,
    "best-generative-ai-agentic-ai-courses": retarget_19,
    "step-by-step-generative-ai-learning-path": retarget_20,
    "agentic-ai-projects-that-get-you-hired": retarget_21,
};

export function getArticle(slug) {
    if (!isArticleSlug(slug))
        return null;
    const a = structuredClone(sources[slug]);
    if (slug === BLOG_SLUG)
        return applyYear2027(slug, applyBlogCopy(a));
    const config = COMPARE_CONFIGS[slug];
    const base = config ? upgradeComparisonBlog(a, config) : a;
    const retarget = RETARGETS[slug];
    // learnbay_v3: links to sets not shipped yet are taken out (course-city/unshipped.js)
    // 18 Dec 2026: edition-year wording moves to 2027 (year-2027.js)
    return applyYear2027(slug, unshipped(retarget ? retarget(base) : base));
}
