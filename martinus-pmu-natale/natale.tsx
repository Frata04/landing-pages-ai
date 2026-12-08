import { createFileRoute } from "@tanstack/react-router";
import { MxPage } from "@/mx/MxPage";
import html from "@/mx/landing.body.txt?raw";
import dc from "@/mx/natale.body.txt?raw";
import lead from "@/mx/lead.body.txt?raw";
import leadJs from "@/mx/lead.script.txt?raw";
import dcJs from "@/mx/natale.script.txt?raw";

// /natale: landing offerta di Natale (video + quiz provincia) + popup del modulo (lead) che manda al gestionale
const base = html.split('<div class="pm" id="top">')[0];
const pageHtml = base + dc;

export const Route = createFileRoute("/natale")({
  head: () => ({
    meta: [
      { title: "A dicembre solo 2 dermopigmentiste, una per provincia — Agenda Martinus" },
      { name: "description", content: "Per dermopigmentiste: a dicembre solo 2 posti e 50 € di sconto per Natale. 10–15 clienti nuove al mese, se non arrivano non paghi. Una sola professionista per provincia." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "A dicembre prendiamo solo 2 dermopigmentiste. Una per provincia." },
      { property: "og:description", content: "Solo 2 posti e 50 € di sconto per Natale. Una sola professionista per provincia." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://pmu.martinusagency.com/mx/og-pmu.jpg?v=2" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://pmu.martinusagency.com/natale" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/mx/fonts/manrope-latin-700-normal.woff2", crossOrigin: "anonymous" },
    ],
  }),
  component: Natale,
});

function Natale() {
  return <MxPage html={pageHtml + lead} js={leadJs + "\n" + dcJs} />;
}
