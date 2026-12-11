import { getSiteEntries } from "@/lib/site-urls";
import { guides } from "@/data/guides";
import { operators } from "@/lib/operators";
import { slots } from "@/data/slots";
import { blogArticles, CATEGORY_SLUG, categoryHubs } from "@/data/blog";
import { news } from "@/data/news";
import { activePaymentMethods } from "@/lib/payments";

export type NetworkPage = { path: string; title: string };

const labels = new Map<string, string>([
  ["/", "GuidaCasinò Italia"], ["/guide", "Tutte le guide"],
  ["/mappa-sito", "Mappa del sito"], ["/recensioni", "Recensioni dei casinò ADM"],
  ["/slot", "Catalogo delle slot"], ["/bonus", "Guida ai bonus casinò"],
  ["/slot-piu-giocate", "Slot più giocate"], ["/pagamenti", "Metodi di pagamento"],
  ["/blog", "Articoli del blog"], ["/news", "Notizie sui casinò"],
  ["/autore/gianluca-pinna", "Gianluca Pinna: autore"],
  ["/assistente-guida-casino", "Assistente GuidaCasinò"],
  ["/note-legali", "Note legali"], ["/privacy", "Privacy e cookie"],
  ...guides.map((g): [string, string] => [g.path, g.title]),
  ...operators.map((o): [string, string] => [`/operatori/${o.slug}`, `Recensione ${o.name}`]),
  ...slots.map((s): [string, string] => [`/slot/${s.slug}`, s.name]),
  ...activePaymentMethods.map((m): [string, string] => [`/pagamenti/${m.slug}`, m.name]),
  ...blogArticles.map((a): [string, string] => [`/blog/${CATEGORY_SLUG[a.category]}/${a.slug}`, a.h1]),
  ...categoryHubs.map((h): [string, string] => [`/blog/${h.slug}`, `Articoli: ${h.category}`]),
  ...news.map((n): [string, string] => [`/news/${n.slug}`, n.h1]),
]);

export function pageTopic(path: string): string {
  if (/preliev|pagament|paypal|postepay|apple-pay|deposito-minimo/.test(path)) return "pagamenti";
  if (/bonus|requisiti-scommessa/.test(path)) return "bonus";
  if (/slot|rtp|volatilita/.test(path)) return "slot";
  if (/scommess|quote|pronostici|bankroll/.test(path)) return "scommesse";
  if (/roulette|blackjack|baccarat|poker|bingo|craps|game-show|casino-live/.test(path)) return "giochi";
  if (/sicuri|sicurezza|licenza|spid|registrarsi|conto-gioco|responsabile|adm-vs|non-aams/.test(path)) return "sicurezza";
  return "casino";
}

export const networkPages: NetworkPage[] = getSiteEntries().map(({ path }) => ({
  path,
  title: labels.get(path) ?? path.slice(1).replaceAll("-", " "),
})).sort((a, b) => pageTopic(a.path).localeCompare(pageTopic(b.path)) || a.path.localeCompare(b.path));

/** Stable bidirectional ring: every canonical page has incoming editorial links. */
export function adjacentPages(path: string, pages: NetworkPage[] = networkPages): NetworkPage[] {
  const index = pages.findIndex((p) => p.path === path);
  if (index < 0 || pages.length < 2) return [];
  return [pages[(index + pages.length - 1) % pages.length], pages[(index + 1) % pages.length]]
    .filter((page): page is NetworkPage => Boolean(page))
    .filter((page, i, all) => page.path !== path && all.findIndex((p) => p.path === page.path) === i);
}

/** Prefer the same subject; use adjacent entries to cover every guide without randomness. */
export function relatedGuides(path: string, limit = 5) {
  const pool = guides.filter((g) => g.path !== path);
  const neighbors = adjacentPages(path, guides);
  const operator = path.startsWith("/operatori/") ? path.split("/")[2] : undefined;
  const operatorGuides = operator ? pool.filter((g) => g.path.includes(operator)) : [];
  const candidates = [...operatorGuides, ...neighbors, ...pool.filter((g) => pageTopic(g.path) === pageTopic(path)), ...pool];
  const seen = new Set<string>();
  return candidates.filter((g) => {
    if (seen.has(g.path)) return false;
    seen.add(g.path);
    return true;
  }).slice(0, Math.max(0, limit));
}