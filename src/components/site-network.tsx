import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { adjacentPages } from "@/lib/site-network";

export function SiteNetwork() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const pages = adjacentPages(pathname.replace(/\/$/, "") || "/");
  if (!pages.length) return null;
  return (
    <nav aria-label="Percorsi di approfondimento" className="mx-auto w-full max-w-6xl border-t border-border px-3 py-6 md:px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {pages.map((page, index) => (
          <Link key={page.path} to={page.path} className="flex min-w-0 items-center gap-3 text-sm text-foreground hover:text-gold">
            {index === 0 ? <ArrowLeft className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0" />}
            <span className="min-w-0 break-words">{page.title}</span>
          </Link>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {pathname !== "/guide" ? <Link to="/guide" className="hover:text-gold">Tutte le guide</Link> : null}
        {pathname !== "/mappa-sito" ? <Link to="/mappa-sito" className="hover:text-gold">Mappa del sito</Link> : null}
      </div>
    </nav>
  );
}