"use client";
import { useEffect } from "react";
import { useCounselling } from "@/v3/a2p2/components/site/counselling-provider";
/** links that open a form straight away: ?form=brochure, ?form=callback, ?form=emi */
const INTENTS = ["brochure", "callback", "emi"];
/** Tells the site's one pop-up which program page it is on, so it opens the program's own form (client, 30 Dec 2026). */
export function ProgramFormSetup({ info }) {
    const { setProgramForm, open } = useCounselling();
    useEffect(() => {
        setProgramForm(info);
        const want = new URLSearchParams(window.location.search).get("form");
        const intent = INTENTS.find((x) => x === want);
        if (intent)
            open({ intent });
        return () => setProgramForm(null);
    }, [info, setProgramForm, open]);
    return null;
}
