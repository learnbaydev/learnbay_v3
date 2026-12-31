import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { AppliedAiV3Page, appliedAiV3Program } from "@/v3/a2p2/components/applied-ai-v3/applied-ai-v3-page";
import { p27Metadata } from "@/v3/a2p2/components/program-2027/seo";
import { THEMES } from "@/v3/a2p2/components/program-2027/themes";
import { programJsonLd, programMetadata } from "@/v3/a2p2/p27/content/programs/json-ld";
import styles from "@/v3/styles/p27-applied-ai.module.css";

// AI Practitioner Master Certification: the 2027 program page (reference branch A2P2-31-Dec, 31 Dec 2026)
const data = appliedAiV3Program();
const metadata = p27Metadata(programMetadata(data), "applied-ai");

export default function AppliedAiPractitionerProgramPage() {
  return (
    <PageShell metadata={metadata} themeColor={THEMES["applied-ai"].pg} styles={styles} jsonLd={programJsonLd(data)} fullBleed fv4>
      <AppliedAiV3Page d={data} />
    </PageShell>
  );
}
