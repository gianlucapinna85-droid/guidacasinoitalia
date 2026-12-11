import { operators, type Operator } from "@/lib/operators";
import { getOperatorBonus, type BonusDetail } from "@/data/bonuses";

export type WheelPreference = "no-deposit" | "deposit";
export type WheelOffer = { operator: Operator; detail: BonusDetail; source: string; sourceType: "ufficiale" | "settore" };

/** Reuse declared offers and original destinations; the wheel never awards a bonus. */
export function wheelOffers(preference: WheelPreference): WheelOffer[] {
  return operators.filter((operator) => new URL(operator.officialUrl).hostname === "bonus.affilroi.com")
    .flatMap((operator) => {
      const bonus = getOperatorBonus(operator.slug);
      const detail = preference === "no-deposit" ? bonus?.noDeposit : bonus?.deposit;
      if (!bonus || !detail) return [];
      return [{ operator, detail, source: bonus.source, sourceType: bonus.sourceType ?? "ufficiale" }];
    });
}

/** Sector zero is centered below the fixed pointer at the top. */
export function nextWheelRotation(current: number, index: number, count: number): number {
  if (count < 1 || index < 0 || index >= count) throw new RangeError("Settore non valido");
  return (Math.floor(current / 360) + 5) * 360 + ((360 - index * 360 / count) % 360);
}

export function wheelSectorAtPointer(rotation: number, count: number): number {
  if (count < 1) throw new RangeError("Ruota vuota");
  const normalized = ((rotation % 360) + 360) % 360;
  return Math.round((360 - normalized) / (360 / count)) % count;
}

export function chooseWheelSector(count: number): number {
  if (count < 1) throw new RangeError("Ruota vuota");
  const random = new Uint32Array(1);
  crypto.getRandomValues(random);
  return Math.floor((random[0] ?? 0) / 4294967296 * count);
}