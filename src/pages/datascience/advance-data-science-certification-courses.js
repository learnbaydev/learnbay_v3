import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { Program2027Page, program2027Metadata } from "@/v3/a2p2/components/program-2027/program-2027-page";
import { THEMES } from "@/v3/a2p2/components/program-2027/themes";
import { dataProfessionalsCopy as copy } from "@/v3/a2p2/content/programs/program-2027/copy/data-professionals";
import { dataProfessionalsData as data } from "@/v3/a2p2/content/programs/program-2027/data/data-professionals";
import styles from "@/v3/styles/p27.module.css";

// AI for Data Professionals: the 2027 program page (reference branch A2P2-31-Dec, 31 Dec 2026)
const metadata = program2027Metadata({ copy, data });

export default function AiForDataProfessionalsPage() {
  return (
    <PageShell metadata={metadata} themeColor={THEMES[copy.key].pg} styles={styles} fullBleed fv4>
      <Program2027Page copy={copy} data={data} />
    </PageShell>
  );
}
