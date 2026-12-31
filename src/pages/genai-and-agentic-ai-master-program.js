import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { GenaiMasterV4Page, genaiMasterV4Data } from "@/v3/a2p2/components/genai-master-v4/genai-master-v4-page";
import { genaiMasterProgram } from "@/v3/a2p2/content/programs/genai-and-agentic-ai-master-program";
import { p27Metadata } from "@/v3/a2p2/components/program-2027/seo";
import { THEMES } from "@/v3/a2p2/components/program-2027/themes";
import { programJsonLd, programMetadata } from "@/v3/a2p2/p27/content/programs/json-ld";
import styles from "@/v3/styles/p27-genai-master.module.css";

// GenAI and Agentic AI Master Program: the 2027 program page (reference branch A2P2-31-Dec, 31 Dec 2026)
const data = genaiMasterV4Data(genaiMasterProgram);
const metadata = p27Metadata(programMetadata(data), "genai-master");

export default function GenaiMasterProgramPage() {
  return (
    <PageShell metadata={metadata} themeColor={THEMES["genai-master"].pg} styles={styles} jsonLd={programJsonLd(data)} fullBleed fv4>
      <GenaiMasterV4Page d={data} />
    </PageShell>
  );
}
