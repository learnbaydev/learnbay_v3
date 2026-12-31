"use client";
import { BROCHURES } from "@/v3/content/brochures";
import { V3_PORTAL_ID } from "@/v3/lib/portal";
import { Dialog } from "@base-ui/react/dialog";
import { usePathname } from "next/navigation";
import { X } from "@/v3/a2p2/components/icons";
import { formTitle, ProgramForm } from "@/v3/a2p2/components/program-form/form";
/**
 * The pop-up on the 2027 program pages (client references, 30 Dec 2026): a short blue header, then the form, the same on phones
 * and desktop (client, 30 Dec 2026: "keep the simple just like the mobile version form"; no certificates or figures beside it).
 * One blue on every page. No IBM (client, 29 Dec 2026).
 */
const LINE = {
    brochure: ["Everything about the program.", "In one PDF."],
    callback: ["Talk to an expert.", "Plan your next step."],
    emi: ["Fee and EMI plans.", "Explained on one call."],
};
export default function ProgramFormDialog({ info, isOpen, setOpen, opts, version }) {
    const path = usePathname() ?? "";
    const intent = opts.intent ?? "callback";
    const line = LINE[intent];
    return (<Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal container={typeof document !== "undefined" ? document.getElementById(V3_PORTAL_ID) : undefined}>
        <Dialog.Backdrop className="pf-backdrop"/>
        <Dialog.Popup className="v9 pf-pop">
          <Dialog.Title className="visually-hidden">{formTitle(intent)}</Dialog.Title>
          <div className="pf-panel">
            <p className="pf-name">{info.name}</p>
            <p className="pf-line">
              {line[0]} <span>{line[1]}</span>
            </p>
          </div>
          <div className="pf-side">
            <ProgramForm key={version} download={intent === "brochure" ? BROCHURES[path] : undefined} intent={intent} interest={info.interest} course={info.name} source={`${intent === "callback" ? "dialog" : intent}:${path}`}/>
          </div>
          <Dialog.Close className="pf-close" aria-label="Close">
            <X aria-hidden strokeWidth={2} className="size-5"/>
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>);
}
