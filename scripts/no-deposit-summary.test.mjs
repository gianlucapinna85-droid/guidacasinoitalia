import { expect, test } from "bun:test";
import { fiftyEuroNoDeposit, noDepositRows } from "../src/lib/no-deposit-summary.ts";

const ops = [
  { slug: "a", name: "Alfa" },
  { slug: "b", name: "Beta" },
  { slug: "c", name: "Gamma" },
  { slug: "d", name: "Delta" },
  { slug: "e", name: "Epsilon" },
];
const data = {
  a: { slug: "a", noDeposit: { amount: "50 € gratis", condition: "Registrazione" }, deposit: null, source: "x" },
  b: { slug: "b", noDeposit: { amount: "50 giri gratis", condition: "SPID" }, deposit: null, source: "x" },
  c: { slug: "c", noDeposit: { amount: "Fino a 50 €", condition: "SPID" }, deposit: null, source: "x", sourceType: "settore" },
  d: { slug: "d", noDeposit: null, deposit: null, source: "x" },
  e: { slug: "e", noDeposit: { amount: "250 € gratis", condition: "SPID" }, deposit: null, source: "x" },
};
const rows = noDepositRows(ops, (slug) => data[slug]);

test("solo i 50 euro in denaro contano come bonus da 50 euro", () => {
  expect(fiftyEuroNoDeposit(rows)).toEqual(["Alfa"]);
});

test("un importo non pubblicato resta dichiarato come non disponibile", () => {
  expect(rows[3]).toEqual({ name: "Delta", amount: "Dato non disponibile", condition: "Verificare sul sito ufficiale dell'operatore.", source: "—" });
  expect(rows[2].source).toBe("Fonte di settore");
  expect(rows[0].source).toBe("Sito ufficiale");
});
