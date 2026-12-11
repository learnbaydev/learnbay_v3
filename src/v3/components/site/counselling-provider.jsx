"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const CounsellingContext = createContext({ open: () => { }, setAutoProgram: () => { } });

// Speed: the dialog (Base UI + form) is fetched only when first opened.
const CounsellingDialog = dynamic(() => import("@/v3/components/site/counselling-dialog"), { ssr: false });

export function useCounselling() {
    return useContext(CounsellingContext);
}

const AUTO_MS = 5000;
const AUTO_KEY = "lb-form-shown";
/** pages that are the form already, legal text, or the separate Projects showcase */
const NO_AUTO = /^\/(submit-info|contact-us|privacy-policy|terms-conditions|refund-cancellation-policy|student-projects|preview)(\/|$)/;
// The Bangalore AI and FDE city pages and blogs were exit-intent only (no popup on phones); since 4 Dec 2026
// (client) they open the form 5 seconds into a visit, on every device, like the source site's other pages.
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

    const open = useCallback((o = {}) => {
        markShown(); // once the reader opens it themselves, never auto-open it this visit
        setOpts(o);
        setVersion((v) => v + 1);
        setMounted(true);
        setOpen(true);
    }, []);

    // the page's own program (set by <AutoPopupProgram>), so the auto popup skips the course question
    const autoProgram = useRef(undefined);
    const setAutoProgram = useCallback((p) => {
        autoProgram.current = p;
    }, []);
    const value = useMemo(() => ({ open, setAutoProgram }), [open, setAutoProgram]);

    // Auto popup (client request, 2026-11-30): open the form 5 seconds into a visit. Once per browser
    // session; skipped if the reader already opened it, on the pages that are the form or legal text,
    // on the Learnbay Projects showcase, while another dialog (e.g. the chat) is open, or if the tab is hidden.
    const pathname = usePathname();
    const path = useRef(pathname);
    path.current = pathname;
    useEffect(() => {
        if (wasShown())
            return;
        const t = window.setTimeout(() => {
            if (wasShown() || document.hidden || NO_AUTO.test(path.current ?? ""))
                return;
            if (document.querySelector('[role="dialog"]:not([hidden])'))
                return;
            open({ intent: "callback", program: autoProgram.current });
        }, AUTO_MS);
        return () => window.clearTimeout(t);
    }, [open]);

    return (<CounsellingContext.Provider value={value}>
      {children}
      {mounted ? <CounsellingDialog isOpen={isOpen} setOpen={setOpen} opts={opts} version={version}/> : null}
    </CounsellingContext.Provider>);
}

/** Tells the auto popup which program this page is about (renders nothing). */
export function AutoPopupProgram({ program }) {
    const { setAutoProgram } = useCounselling();
    useEffect(() => {
        setAutoProgram(program);
        return () => setAutoProgram(undefined);
    }, [program, setAutoProgram]);
    return null;
}

/** A button that opens the counselling dialog. Usable from server components. */
export function CounsellingButton({ children, className, program, intent = "callback", programTitle, ...rest }) {
    const { open } = useCounselling();
    return (<button type="button" className={className} onClick={() => open({ program, intent, programTitle })} aria-haspopup="dialog" {...rest}>
      {children}
    </button>);
}
