import type { OperatorBonus } from "@/data/bonuses";

export type NoDepositRow = { name: string; amount: string; condition: string; source: string };

/** Righe della tabella "bonus senza deposito dichiarati", una per operatore. */
export function noDepositRows(
  ops: ReadonlyArray<{ slug: string; name: string }>,
  bonusOf: (slug: string) => OperatorBonus | undefined,
): NoDepositRow[] {
  return ops.map((op) => {
    const bonus = bonusOf(op.slug);
    const detail = bonus?.noDeposit ?? null;
    return {
      name: op.name,
      amount: detail?.amount ?? "Dato non disponibile",
      condition: detail?.condition ?? "Verificare sul sito ufficiale dell'operatore.",
      source: !detail ? "—" : bonus?.sourceType === "settore" ? "Fonte di settore" : "Sito ufficiale",
    };
  });
}

/** Operatori che dichiarano esattamente 50 euro in denaro (non giri, non massimali "fino a"). */
export function fiftyEuroNoDeposit(rows: ReadonlyArray<NoDepositRow>): string[] {
  return rows.filter((r) => /^50\s*€/.test(r.amount.trim())).map((r) => r.name);
}
