import "@/styles/globals.css";
import "@/styles/Button.css";
import Script from "next/script";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useEffect } from "react";
import TagManager from "react-gtm-module";
import { Poppins } from "next/font/google";
import { PopupProvider, usePopup } from "../context/PopupContext";
import Popup from "../components/Popup/Popup";
import { useRouter } from "next/router";
import DSAPopupWrapper from "@/components/CoursePage/NewDSA/DSAPopup/DSAPopup";
import { isArticleSlug } from "@/v3/content/articles/slugs";

// Rendered once here so every route gets the floating WhatsApp button.
const WhatsappFloat = dynamic(() =>
  import("@/components/Global/WhatappsFloat/WhatsappFloat")
);

// Mobile-only "Apply For Counselling" bar on every route. Pages that render
// their own BottomBar (with page-specific props) hide this one via CSS.
const GlobalBottomBar = dynamic(() =>
  import("@/components/Global/BottomBar/BottomBar")
);
const NO_BOTTOM_BAR = ["/submit-info"];
const hasBottomBar = (pathname) =>
  !NO_BOTTOM_BAR.includes(pathname) && !/thank-you/i.test(pathname);

// Pages built with the v3 design (src/v3) bring their own floating WhatsApp
// button, mobile sticky bar and counselling popup, so the site-wide ones
// are skipped there (matched on the real URL: the blog is /blogs/[slug]).
const V3_PAGES = new Set([
  // the 2027 program pages, About us, Contact us and Reviews (branch A2P2-31-Dec, 31 Dec 2026)
  "/ai-engineering-master-program",
  "/datascience/advance-data-science-certification-courses",
  "/datascience/data-science-and-ai-master-certification-program",
  "/artificial-intelligence/generative-ai-analytics-course",
  "/genai-agentic-ai-managers-leaders",
  "/ai-course-for-hr-professionals",
  "/ai-course-for-marketing-professionals",
  "/ai-course-for-bfsi-professionals",
  "/ai-course-for-healthcare-professionals",
  "/ai-course-for-manufacturing-and-supply-chain",
  "/ai-security-and-governance-course",
  "/genai-and-agentic-ai-master-program",
  "/artificial-intelligence/applied-ai-practitioner-program",
  "/about-us",
  "/contact-us",
  "/reviews",
  "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore",
  "/blogs/best-ai-courses-in-bangalore-with-placement-assistance",
  "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore",
  "/blogs/best-forward-deployed-engineer-courses-in-bangalore",
  // FDE release, 7 Dec 2026: India and Hyderabad FDE city pages and blogs
  "/artificial-intelligence/forward-deployed-engineer-course-in-india",
  "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad",
  "/blogs/best-forward-deployed-engineer-courses-in-india",
  "/blogs/best-forward-deployed-engineer-courses-in-hyderabad",
  // FDE release, 8 Dec 2026: Pune FDE city page and blog
  "/artificial-intelligence/forward-deployed-engineer-course-in-pune",
  "/blogs/best-forward-deployed-engineer-courses-in-pune",
  // FDE release, 10 Dec 2026 (scheduled 9 Dec): Delhi FDE city page and blog
  "/artificial-intelligence/forward-deployed-engineer-course-in-delhi",
  "/blogs/best-forward-deployed-engineer-courses-in-delhi",
  // FDE release, 11 Dec 2026 (scheduled 10 Dec): Chennai FDE city page and blog
  "/artificial-intelligence/forward-deployed-engineer-course-in-chennai",
  "/blogs/best-forward-deployed-engineer-courses-in-chennai",
  // release 2026-12-11 (set existing-pages): AI, DS, ML city and country pages, the online MSc pages, the DS India hub
  "/datascience/delhi/artificial-intelligence-ai-course-training-delhi",
  "/datascience/chennai/artificial-intelligence-ai-course-training-chennai",
  "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad",
  "/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai",
  "/datascience/pune/artificial-intelligence-ai-course-training-pune",
  "/datascience/pune/data-science-course-training-in-pune",
  "/datascience/hyderabad/data-science-course-training-in-hyderabad",
  "/datascience/chennai/data-science-course-training-in-chennai",
  "/datascience/delhi/data-science-course-training-in-delhi",
  "/datascience/india/data-science-course-training-in-noida",
  "/datascience/mumbai/data-science-course-training-in-mumbai",
  "/datascience/bangalore/data-science-course-training-in-marathahalli",
  "/datascience/india/data-science-course-training-in-kolkata",
  "/datascience/india/data-science-course-training-in-bhubaneswar",
  "/datascience/india/data-science-course-training-in-patna",
  "/datascience/india/data-science-course-training-in-coimbatore",
  "/datascience/india/data-science-course-training-in-kochi",
  "/datascience/india/data-science-course-training-in-indore",
  "/datascience/india/data-science-course-training-in-nagpur",
  "/datascience/india/data-science-course-training-in-jaipur",
  "/datascience/bangalore/machine-learning-course-training-in-bangalore",
  "/datascience/pune/machine-learning-course-training-in-pune",
  "/datascience/delhi/machine-learning-course-training-in-delhi",
  "/datascience/hyderabad/machine-learning-course-training-in-hyderabad",
  "/datascience/chennai/machine-learning-course-training-in-chennai",
  "/datascience/mumbai/machine-learning-course-training-in-mumbai",
  "/datascience/dubai/artificial-intelligence-ai-course-training-dubai",
  "/datascience/canada/artificial-intelligence-ai-course-training-canada",
  "/datascience/canada/data-science-course-training-in-canada",
  "/datascience/uk/data-science-course-training-in-uk",
  "/datascience/bangladesh/data-science-course-training-in-bangladesh",
  "/datascience/bangladesh/data-science-course-training-in-dhaka",
  "/datascience/dubai/machine-learning-course-training-in-dubai",
  "/datascience/canada/machine-learning-course-training-in-canada",
  "/datascience/southafrica/data-science-course-training-in-south-africa",
  "/datascience/nigeria/data-science-course-training-in-nigeria",
  "/datascience/egypt/data-science-course-training-in-egypt",
  "/datascience/singapore/data-science-course-training-in-singapore",
  "/datascience/usa/data-science-course-training-in-usa",
  "/datascience/austin/data-science-course-training-in-austin",
  "/datascience/malaysia/data-science-course-training-in-malaysia",
  "/datascience/dubai/data-science-course-training-in-dubai",
  "/datascience/australia/masters-degree-in-data-science-in-australia",
  "/datascience/usa/masters-degree-in-data-science-in-usa",
  "/datascience/germany/master-degree-in-data-science-in-germany",
  "/datascience/data-science-course-training-in-india",
  // 21 Dec 2026, set new-india: the AI India hub
  "/datascience/india/artificial-intelligence-ai-course-training-india",
  // 22 Dec 2026, set new-kolkata: the AI Kolkata page
  "/datascience/india/artificial-intelligence-ai-course-training-kolkata",
  // 28 Dec 2026, set new-lucknow: the DS Lucknow page
  "/datascience/india/data-science-course-training-in-lucknow",
  // 29 Dec 2026, set new-chandigarh: the DS Chandigarh page
  "/datascience/india/data-science-course-training-in-chandigarh",
  // 30 Dec 2026, set new-ahmedabad: the DS Ahmedabad page
  "/datascience/india/data-science-course-training-in-ahmedabad",
  // 31 Dec 2026, set new-dehradun: the DS Dehradun page
  "/datascience/india/data-science-course-training-in-dehradun",
  // Cloud & DevOps Masters V3 (reference release-2026-12-18/cloudmaster-program), the final page on its own URL
  "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
  // 22 Dec 2026, reference CND_OtherPagesANDblogs: the Advanced program and the five role pages in the Cloud V2 design
  "/cloud-and-devops/advanced-cloud-computing-and-devops-program",
  "/cloud-and-devops/cloud-computing-and-devops-for-network-professionals",
  "/cloud-and-devops/cloud-computing-and-devops-for-qa-and-software-test-engineers",
  "/cloud-and-devops/cloud-computing-and-devops-for-database-administrators",
  "/cloud-and-devops/cloud-computing-and-devops-for-system-administrators",
  "/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations",
  // FDE course page: the Forward Deployed AI Engineer Accelerator (reference FDEAccelerator branch, 19 Dec 2026)
  "/artificial-intelligence/forward-deployed-engineer-course",
  // the FDE Career Transition Program (10 months), 23 Dec 2026
  "/artificial-intelligence/forward-deployed-engineer-course-fde-career-transition",
]);
// every v3 blog counts too (slug list only, no article data), so a new blog needs no line above
const isV3Page = (asPath = "") => {
  const path = asPath.split(/[?#]/)[0].replace(/\/$/, "");
  return V3_PAGES.has(path) || (path.startsWith("/blogs/") && isArticleSlug(path.slice(7)));
};

const georama = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const App = ({ Component, pageProps }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      TagManager.initialize({ gtmId: "GTM-NN8XWH8" });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <PopupProvider>
      <Head>
        {/* Next's default is `width=device-width` only; initial-scale=1 stops
            iOS Safari zooming the layout on orientation change. */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>
      <main className={georama.className}>
        <Script
          strategy="lazyOnload"
          onError={(err) => {
            console.error("Error", err);
          }}
          onLoad={() => {
            window.dataLayer = window.dataLayer || [];
            function gtag() {
              dataLayer.push(arguments);
            }
            gtag("js", new Date());
            gtag("config", "GTM-NN8XWH8", {
              page_path: window.location.pathname,
            });
          }}
        />
        <ComponentWithPopup Component={Component} pageProps={pageProps} />
      </main>
    </PopupProvider>
  );
};

const ComponentWithPopup = ({ Component, pageProps }) => {
  const { popup, triggerPopup, closePopup, dsaPopup, triggerDsaPopup, closeDsaPopup } = usePopup();
  const router = useRouter();

  useEffect(() => {
    // Blog posts run their own scroll-triggered popup (BlogAutoPopup), which
    // shares the same `hasSeenPopup` session flag. Excluded here so a reader
    // never gets both.
    if (isV3Page(router.asPath)) return;
    if (router.pathname !== "/organic/generic" && router.pathname !== "/submit-info" && router.pathname !== "/fullstack/dsa-system-design" && router.pathname !== "/blogs/[slug]") {
      const timer = setTimeout(() => {
        triggerPopup("");
      }, 5000);

      return () => clearTimeout(timer);
    }else if (router.pathname === "/fullstack/dsa-system-design") {
      const timer = setTimeout(() => {
        triggerDsaPopup("Welcome to the DSA section!");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [router.pathname]);

  return (
    <>
    {dsaPopup.show && <DSAPopupWrapper message={dsaPopup.message} onClose={closeDsaPopup} />}
      {popup.show && <Popup message={popup.message} onClose={closePopup} />}
      <Component {...pageProps} />
      {hasBottomBar(router.pathname) && !isV3Page(router.asPath) && (
        <GlobalBottomBar dataScienceCounselling className="globalBottomBar" />
      )}
      {!isV3Page(router.asPath) && <WhatsappFloat />}
    </>
  );
};

export default App;
