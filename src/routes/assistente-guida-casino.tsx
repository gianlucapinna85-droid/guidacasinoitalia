import { createFileRoute, Link } from "@tanstack/react-router";
import { RotateCw, CheckCircle2, Cookie, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/site-layout";

const SITE = "https://www.guidacasino-italia.it";
const TITLE = "Ruota della fortuna: offerte e condizioni | GuidaCasinò.IT";
const DESCRIPTION =
  "La ruota di GuidaCasinò.IT seleziona informazioni sulle offerte dei casinò ADM secondo le preferenze scelte, senza assegnare premi. Condizioni, fonti e privacy.";

export const Route = createFileRoute("/assistente-guida-casino")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/assistente-guida-casino` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE}/assistente-guida-casino` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Ruota della fortuna: preferenze, condizioni e uso responsabile",
          description: DESCRIPTION,
          inLanguage: "it-IT",
          author: { "@type": "Person", name: "Gianluca Pinna" },
          publisher: {
            "@type": "Organization",
            name: "GuidaCasinò.IT",
            url: SITE,
          },
          mainEntityOfPage: `${SITE}/assistente-guida-casino`,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Ruota della fortuna",
              item: `${SITE}/assistente-guida-casino`,
            },
          ],
        }),
      },
    ],
  }),
  component: AssistenteGuidaCasinoPage,
});

const FEATURES = [
  {
    icon: SlidersHorizontal,
    title: "Preferenze esplicite",
    text: "La selezione distingue le informazioni sui bonus senza deposito da quelle sui bonus con deposito.",
  },
  {
    icon: ShieldCheck,
    title: "Condizioni dichiarate",
    text: "Importi, requisiti e fonti provengono dagli stessi dati pubblicati nelle schede dei concessionari ADM.",
  },
  {
    icon: Cookie,
    title: "Nessuna profilazione",
    text: "La preferenza resta nella pagina aperta: la ruota non invia dati a un servizio esterno e non crea un profilo del visitatore.",
  },
];

function AssistenteGuidaCasinoPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-4xl px-2.5 py-10 md:px-6 md:py-16">
        <nav className="text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/" className="hover:text-gold">Home</Link> / Ruota della fortuna
        </nav>

        <header className="mt-5 border-b border-border pb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-gold/10 text-gold">
            <RotateCw className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold">Informazioni sui concessionari ADM</p>
          <h1 className="mt-2 font-serif text-3xl leading-tight md:text-5xl">
            Ruota della fortuna: preferenze e condizioni
          </h1>
          <p className="mt-4 max-w-3xl text-base text-muted-foreground md:text-lg">
            Il precedente assistente esterno è stato rimosso. Al suo posto è disponibile una ruota
            che seleziona una scheda informativa tra le offerte già riportate su GuidaCasinò.IT.
            Non è un concorso, non accetta puntate e non assegna premi o bonus.
          </p>
        </header>

        <section className="py-9">
          <h2 className="font-serif text-2xl md:text-3xl">Come vengono selezionate le informazioni</h2>
          <p className="mt-3 text-muted-foreground">
            La preferenza scelta determina la tipologia di informazioni mostrate. Il giro seleziona
            casualmente un concessionario del gruppo disponibile, senza cambiare le condizioni
            pubblicate dall’operatore. Non si tratta di un’offerta esclusiva o riservata al visitatore.
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="rounded-lg border border-border bg-card p-5">
                <feature.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border py-9">
          <h2 className="font-serif text-2xl md:text-3xl">Cosa verificare prima di aderire a un’offerta</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground md:text-base">
            {[
              "Disponibilità attuale: la data di rilevazione è indicata nella scheda e non garantisce che l’offerta sia ancora attiva.",
              "Requisiti di accesso: nuovo conto, verifica dell’identità e deposito eventualmente richiesto.",
              "Requisiti di puntata, scadenze, giochi ammessi e limiti di conversione indicati nei termini ufficiali.",
              "Concessione ADM, maggiore età e strumenti di autolimitazione del concessionario.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-9">
          <h2 className="font-serif text-2xl md:text-3xl">Limiti e uso responsabile</h2>
          <p className="mt-3 text-muted-foreground">
            Il risultato della ruota non è una vincita e non dà diritto a ricevere un importo.
            Le condizioni effettive sono stabilite esclusivamente dal concessionario. I collegamenti
            verso i casinò sono affiliati e possono generare una commissione per il sito.
          </p>
          <div className="mt-6 rounded-lg border border-warning/40 bg-warning/10 p-5">
            <p className="text-sm font-semibold text-warning">Servizio riservato ai maggiorenni</p>
            <p className="mt-2 text-sm text-foreground/90">
              Il gioco può causare dipendenza patologica. Se senti di perdere il controllo, consulta la
              nostra pagina sul gioco responsabile o chiama gratuitamente il numero 800 558822.
            </p>
            <Link to="/gioco-responsabile" className="mt-4 inline-flex text-sm font-semibold text-gold hover:underline">
              Strumenti e contatti per il gioco responsabile →
            </Link>
          </div>
        </section>

        <section className="border-t border-border pt-9">
          <h2 className="font-serif text-2xl md:text-3xl">Privacy e controllo</h2>
          <p className="mt-3 text-muted-foreground">
            La ruota funziona nella pagina, senza il precedente servizio esterno. Non richiede dati
            personali e non conserva le preferenze dopo il ricaricamento. È disponibile anche quando
            rifiuti i cookie facoltativi; i servizi di misurazione del sito restano soggetti alle tue
            scelte. Visitando un casinò si applicano la sua informativa e le sue condizioni.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("gc:open-cookie-preferences"))}
              className="gc-btn-secondary px-4 py-2.5 text-sm"
            >
              Gestisci cookie
            </button>
            <Link to="/privacy" className="gc-btn-secondary px-4 py-2.5 text-sm">
              Leggi la privacy
            </Link>
          </div>
        </section>
      </article>
    </PageShell>
  );
}