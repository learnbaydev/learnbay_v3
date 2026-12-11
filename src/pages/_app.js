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
]);
const isV3Page = (asPath = "") => V3_PAGES.has(asPath.split(/[?#]/)[0]);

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
