import { useState } from "react";
import { Download, Printer } from "lucide-react";
import { useLang } from "../context/LanguageContext.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { Alpana, Lotus } from "./Ornaments.jsx";

/** Opens the browser's print dialog for the A4 card; guests choose "Save as PDF". */
export async function printInvitation() {
  try {
    await document.fonts?.ready; // make sure Bengali fonts are loaded before printing
  } catch {
    /* ignore */
  }
  const prevTitle = document.title;
  document.title = "Wedding-Invitation"; // becomes the suggested PDF file name
  const restore = () => {
    document.title = prevTitle;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
  setTimeout(restore, 1000);
}

export default function InvitationDownload() {
  const { t } = useLang();
  const [busy, setBusy] = useState(false);

  const onClick = async () => {
    setBusy(true);
    await printInvitation();
    setBusy(false);
  };

  return (
    <section id="invitation" className="section invitation-dl fabric-red" aria-labelledby="dl-title">
      <Alpana size={520} className="dl-alpana" color="rgba(198,161,91,.25)" accent="rgba(255,248,233,.08)" />
      <div className="container container--narrow center">
        <SectionHeading id="dl-title" kicker={t("pdf.kicker")} title={t("pdf.title")} tkey="pdf.title" light>
          <p>{t("pdf.text")}</p>
        </SectionHeading>
        <div className="dl-card reveal">
          <div className="dl-preview" aria-hidden="true">
            <Lotus size={44} />
            <span lang="bn">শুভ বিবাহ</span>
            <i />
            <i />
            <i />
          </div>
          <div>
            <button type="button" className="btn btn-gold btn-lg" onClick={onClick} disabled={busy}>
              {busy ? <Printer size={20} aria-hidden="true" /> : <Download size={20} aria-hidden="true" />}
              {busy ? t("pdf.preparing") : t("pdf.button")}
            </button>
            <p className="dl-hint">{t("pdf.hint")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
