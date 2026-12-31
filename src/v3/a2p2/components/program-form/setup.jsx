"use client";
import { useEffect, useRef } from "react";
import { useCounselling } from "@/v3/a2p2/components/site/counselling-provider";
/** links that open a form straight away: ?form=brochure, ?form=callback, ?form=emi */
const INTENTS = ["brochure", "callback", "emi"];
/** Tells the site's one pop-up which program page it is on, so it opens the program's own form (client, 30 Dec 2026). */
export function ProgramFormSetup({ info }) {
    const { setProgramForm, open } = useCounselling();
    // learnbay_v3: the page can render again with a new info object; the form must not be rebuilt under the reader
    const latest = useRef(info);
    latest.current = info;
    const opened = useRef(false);
    useEffect(() => {
        setProgramForm(latest.current);
        const want = new URLSearchParams(window.location.search).get("form");
        const intent = INTENTS.find((x) => x === want);
        if (intent && !opened.current) {
            opened.current = true;
            open({ intent });
        }
        return () => setProgramForm(null);
    }, [info.key, setProgramForm, open]);
    return null;
}
