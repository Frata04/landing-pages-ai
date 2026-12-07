import { createFileRoute } from "@tanstack/react-router";
import { MxPage } from "@/mx/MxPage";
import html from "@/mx/landing.body.txt?raw";
import dc from "@/mx/dicembre.body.txt?raw";
import lead from "@/mx/lead.body.txt?raw";
import leadJs from "@/mx/lead.script.txt?raw";
import dcJs from "@/mx/dicembre.script.txt?raw";

// /dicembre: landing nuova dell'offerta di dicembre (video + quiz provincia) + popup del modulo (lead) che manda al gestionale
const base = html.split('<div class="pm" id="top">')[0];
const pageHtml = base + dc;

export const Route = createFileRoute("/dicembre")({
  head: () => ({
    meta: [
      { title: "Sì, la tua provincia è ancora libera! Offerta di dicembre — Agenda Martinus" },
      { name: "description", content: "Per dermopigmentiste: a dicembre solo 2 posti e 50 € di sconto per le feste. 10–15 clienti nuove al mese, se non arrivano non paghi. Una sola professionista per provincia." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Sì, la tua provincia è ancora libera!" },
      { property: "og:description", content: "Dicembre: solo 2 posti e 50 € di sconto per le feste. Una sola professionista per provincia." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://pmu.martinusagency.com/mx/og-pmu.jpg?v=2" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://pmu.martinusagency.com/dicembre" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/mx/fonts/manrope-latin-700-normal.woff2", crossOrigin: "anonymous" },
    ],
  }),
  component: Dicembre,
});

function Dicembre() {
  return <MxPage html={pageHtml + lead} js={leadJs + "\n" + dcJs} />;
}
