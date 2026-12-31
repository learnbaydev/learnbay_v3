"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
const CounsellingContext = createContext({ open: () => { }, setProgramForm: () => { } });
// Speed: the dialog (Base UI + form) is fetched only when first opened.
const CounsellingDialog = dynamic(() => import("@/v3/a2p2/components/site/counselling-dialog"), { ssr: false });
const ProgramFormDialog = dynamic(() => import("@/v3/a2p2/components/program-form/dialog"), { ssr: false });
export function useCounselling() {
    return useContext(CounsellingContext);
}
const AUTO_MS = 5000;
/** the 2027 program pages, About us and Contact us: the form never opens by itself before 15 seconds (client, 31 Dec 2026: "comes too quick") */
const SLOW_MS = 15000;
const SLOW = /^\/(?:ai-engineering-master-program|genai-and-agentic-ai-master-program|genai-agentic-ai-managers-leaders|ai-security-and-governance-course|ai-course-for-[a-z-]+|artificial-intelligence\/(?:applied-ai-practitioner-program|generative-ai-analytics-course)|datascience\/(?:advance-data-science-certification-courses|data-science-and-ai-master-certification-program)|about-us|contact-us)\/?$/;
const AUTO_KEY = "lb-form-shown";
/** pages that are the form already, legal text, or the separate Projects showcase */
const NO_AUTO = /^\/(submit-info|contact-us|privacy-policy|terms-conditions|refund-cancellation-policy|student-projects|preview)(\/|$)/;
/**
 * Pages whose SEO brief rules out a timed popup (they carry their own hero form): no popup on
 * phones or tablets, and on desktop only when the pointer leaves the window (exit intent).
 */
const EXIT_INTENT_ONLY = new Set([
    "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore",
    // the redesigned blog, now at its real URL (the -1 working copy redirects here)
    "/blogs/best-ai-courses-in-bangalore-with-placement-assistance",
    // the Bangalore FDE city page (3 Dec 2026): same hero form, same exit-intent-only popup as the AI page
    "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore",
    // the Bangalore FDE blog (3 Dec 2026): same template and popup rule as the Bangalore AI blog
    "/blogs/best-forward-deployed-engineer-courses-in-bangalore",
    // the FDE city pages and FDE blogs after Bangalore (4 Dec 2026): same templates, same popup rule
    "/artificial-intelligence/forward-deployed-engineer-course-in-pune",
    "/artificial-intelligence/forward-deployed-engineer-course-in-delhi",
    "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad",
    "/artificial-intelligence/forward-deployed-engineer-course-in-chennai",
    "/blogs/best-forward-deployed-engineer-courses-in-india",
    "/blogs/best-forward-deployed-engineer-courses-in-pune",
    "/blogs/best-forward-deployed-engineer-courses-in-delhi",
    "/blogs/best-forward-deployed-engineer-courses-in-hyderabad",
    "/blogs/best-forward-deployed-engineer-courses-in-chennai",
]);
const wasShown = () => {
    try {
        return sessionStorage.getItem(AUTO_KEY) === "1";
    }
    catch {
        return false;
    }
};
const markShown = () => {
    try {
        sessionStorage.setItem(AUTO_KEY, "1");
    }
    catch {
        /* private mode: the popup may show again, which is harmless */
    }
};
/**
 * One counselling dialog for the whole site. "Get Expert Callback", "Apply Now",
 * "Apply For Counselling" and every brochure button open it.
 */
export function CounsellingProvider({ children }) {
    const [isOpen, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [opts, setOpts] = useState({});
    const [version, setVersion] = useState(0);
    const [programForm, setProgramForm] = useState(null);
    const open = useCallback((o = {}) => {
        markShown(); // once the reader opens it themselves, never auto-open it this visit
        setOpts(o);
        setVersion((v) => v + 1);
        setMounted(true);
        setOpen(true);
    }, []);
    const value = useMemo(() => ({ open, setProgramForm }), [open]);
    // Auto popup (client request, 2026-11-30): open the form 5 seconds into a visit (15 on the 2027 program pages). Once per browser
    // session; skipped if the reader already opened it, on the pages that are the form or legal text,
    // on the Learnbay Projects showcase, while another dialog (e.g. the chat) or the Programs menu is open, or if the tab is hidden.
    const pathname = usePathname();
    const path = useRef(pathname);
    path.current = pathname;
    useEffect(() => {
        if (wasShown() || !EXIT_INTENT_ONLY.has(pathname ?? ""))
            return;
        if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches)
            return;
        const onOut = (e) => {
            if (e.relatedTarget || e.clientY > 0 || wasShown())
                return;
            if (document.querySelector('[role="dialog"]:not([hidden]), #courses-menu:not([hidden])'))
                return;
            open({ intent: "callback" });
        };
        // give the reader time with the page before exit intent can fire
        const arm = window.setTimeout(() => document.addEventListener("mouseout", onOut), 8000);
        return () => {
            window.clearTimeout(arm);
            document.removeEventListener("mouseout", onOut);
        };
    }, [open, pathname]);
    useEffect(() => {
        if (wasShown() || EXIT_INTENT_ONLY.has(path.current ?? ""))
            return;
        const t = window.setTimeout(() => {
            if (wasShown() || document.hidden || NO_AUTO.test(path.current ?? "") || EXIT_INTENT_ONLY.has(path.current ?? ""))
                return;
            if (document.querySelector('[role="dialog"]:not([hidden]), #courses-menu:not([hidden])'))
                return;
            open({ intent: "callback" });
        }, SLOW.test(path.current ?? "") ? SLOW_MS : AUTO_MS);
        return () => window.clearTimeout(t);
    }, [open]);
    return (<CounsellingContext.Provider value={value}>
      {children}
      {!mounted ? null : programForm ? (<ProgramFormDialog info={programForm} isOpen={isOpen} setOpen={setOpen} opts={opts} version={version}/>) : (<CounsellingDialog isOpen={isOpen} setOpen={setOpen} opts={opts} version={version}/>)}
    </CounsellingContext.Provider>);
}
/** A button that opens the counselling dialog. Usable from server components. */
export function CounsellingButton({ children, className, program, intent = "callback", programTitle, ...rest }) {
    const { open } = useCounselling();
    return (<button type="button" className={className} onClick={() => open({ program, intent, programTitle })} aria-haspopup="dialog" {...rest}>
      {children}
    </button>);
}
