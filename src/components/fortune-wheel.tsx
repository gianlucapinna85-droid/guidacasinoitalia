import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ExternalLink, RotateCw, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FortuneWheelArt } from "@/components/fortune-wheel-art";
import { useConsent } from "@/hooks/use-consent";
import { BONUS_LAST_CHECK } from "@/data/bonuses";
import { chooseWheelSector, nextWheelRotation, wheelOffers, type WheelOffer, type WheelPreference } from "@/lib/fortune-wheel";

export function FortuneWheel() {
  const { hydrated, hasDecision } = useConsent();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [open, setOpen] = useState(false);
  const [preference, setPreference] = useState<WheelPreference>("no-deposit");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<WheelOffer | null>(null);
  const pending = useRef<WheelOffer | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinningRef = useRef(false);
  const offers = wheelOffers(preference);

  useEffect(() => {
    // Remove the former external widget even in an already-open preview session.
    for (const id of ["impulz-betting-chat-loader", "betting-chat-widget-root", "gc-impulz-position", "gc-impulz-no-auto-open"]) document.getElementById(id)?.remove();
    delete document.documentElement.dataset["impulzInitialised"];
    delete document.documentElement.dataset["impulzUserOpened"];
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  function completeSpin() {
    if (!spinningRef.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    spinningRef.current = false;
    setSpinning(false);
    setResult(pending.current);
    pending.current = null;
  }

  function changeOpen(value: boolean) {
    if (!value) completeSpin();
    setOpen(value);
  }

  function spin() {
    if (spinningRef.current || !offers.length) return;
    const index = chooseWheelSector(offers.length);
    const chosen = offers[index];
    if (!chosen) return;
    spinningRef.current = true;
    pending.current = chosen;
    setSpinning(true);
    setResult(null);
    setRotation((value) => nextWheelRotation(value, index, offers.length));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(completeSpin, reducedMotion ? 120 : 4400);
  }

  function changePreference(value: WheelPreference) {
    if (spinningRef.current) return;
    setPreference(value);
    setResult(null);
    setRotation(0);
  }

  if (!hydrated || !hasDecision || /^\/(admin|auth|reset-password|gioco-responsabile)(\/|$)/.test(pathname)) return null;

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <Button className="fortune-launcher" size="icon" aria-label="Apri la ruota della fortuna" title="Ruota della fortuna">
          <FortuneWheelArt labels={["", "", "", "", "", ""]} miniature />
        </Button>
      </DialogTrigger>
      <DialogContent className="fortune-dialog fortune-surface" onCloseAutoFocus={(event) => { if (!document.querySelector('.fortune-launcher')) event.preventDefault(); }}>
        <DialogClose asChild>
          <Button variant="ghost" size="icon" className="fortune-close" aria-label="Chiudi la ruota"><X /></Button>
        </DialogClose>
        <div className="fortune-dialog-body">
        <header className="fortune-heading">
          <p className="fortune-kicker">GuidaCasinò Italia · +18</p>
          <DialogTitle className="fortune-title">Ruota della fortuna</DialogTitle>
          <DialogDescription className="fortune-description">Le proposte dei casinò ADM, secondo le tue preferenze.</DialogDescription>
        </header>

        <div className="fortune-preferences" role="group" aria-label="Preferenza promozioni">
          <Button variant="outline" size="sm" aria-pressed={preference === "no-deposit"} disabled={spinning} onClick={() => changePreference("no-deposit")}>Senza deposito</Button>
          <Button variant="outline" size="sm" aria-pressed={preference === "deposit"} disabled={spinning} onClick={() => changePreference("deposit")}>Con deposito</Button>
        </div>

        <div className="fortune-wheel-stage">
          <FortuneWheelArt labels={offers.map((offer) => offer.operator.name)} rotation={rotation} spinning={spinning} onComplete={completeSpin} />
        </div>

        <Button className="fortune-spin" disabled={spinning || !offers.length} onClick={spin}>
          <RotateCw className={spinning ? "animate-spin" : ""} />
          {spinning ? "La ruota gira…" : result ? "Gira ancora" : "Gira la ruota"}
        </Button>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <section className="fortune-result" aria-label="Proposta selezionata">
              <div className="fortune-result-heading">
                {result.operator.logo ? <img src={result.operator.logo} alt={`Logo ${result.operator.name}`} width={92} height={36} className="fortune-result-logo" /> : null}
                <div>
                  <p className="fortune-kicker">La tua selezione · {preference === "no-deposit" ? "senza deposito" : "con deposito"}</p>
                  <h3 className="font-serif text-xl">{result.operator.name}</h3>
                </div>
              </div>
              <p className="fortune-result-amount">{result.detail.amount}</p>
              <p className="fortune-result-condition">{result.detail.condition}</p>
              <p className="fortune-result-note">Dato rilevato il {BONUS_LAST_CHECK}{result.sourceType === "settore" ? " da fonti di settore" : " sul sito dell’operatore"}: disponibilità e condizioni da confermare.</p>
              <Button asChild className="fortune-official-link">
                <a href={result.operator.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Verifica sul sito <ExternalLink /></a>
              </Button>
              <Link to="/operatori/$slug" params={{ slug: result.operator.slug }} onClick={() => changeOpen(false)} className="fortune-review-link">Leggi la recensione di {result.operator.name}</Link>
            </section>
          ) : null}
        </div>

        <footer className="fortune-disclaimer">
          <p><ShieldCheck className="h-3.5 w-3.5 shrink-0" /> Selezione informativa: nessun premio o bonus viene assegnato dalla ruota.</p>
          <p>Link affiliati. Importi e accesso soggetti ai termini del casinò. +18 · Il gioco può causare dipendenza. 800 558822.</p>
        </footer>
        </div>
      </DialogContent>
    </Dialog>
  );
}