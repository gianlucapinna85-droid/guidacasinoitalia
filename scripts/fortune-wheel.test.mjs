import { test, expect } from "bun:test";
import { wheelOffers, nextWheelRotation, wheelSectorAtPointer } from "../src/lib/fortune-wheel.ts";
import { operators } from "../src/lib/operators.ts";
import { getOperatorBonus } from "../src/data/bonuses.ts";

test("wheel preserves the six original AffilROI operator destinations", () => {
  expect(wheelOffers("no-deposit").map(offer => offer.operator.slug)).toEqual(["william-hill", "lottomatica", "goldbet", "snai", "sisal", "eplay24"]);
  for (const offer of wheelOffers("no-deposit")) {
    expect(offer.operator.officialUrl).toBe(operators.find(op => op.slug === offer.operator.slug)?.officialUrl);
  }
});
test("without-deposit preference uses only existing without-deposit conditions", () => {
  for (const offer of wheelOffers("no-deposit")) expect(offer.detail).toEqual(getOperatorBonus(offer.operator.slug)?.noDeposit);
});
test("deposit preference uses only existing deposit conditions", () => {
  for (const offer of wheelOffers("deposit")) expect(offer.detail).toEqual(getOperatorBonus(offer.operator.slug)?.deposit);
});
test("the visible pointer and selected offer agree for every sector across repeated spins", () => {
  let rotation = 0;
  for (let round = 0; round < 4; round++) for (let sector = 0; sector < 6; sector++) {
    const next = nextWheelRotation(rotation, sector, 6);
    expect(next).toBeGreaterThan(rotation + 1440);
    expect(wheelSectorAtPointer(next, 6)).toBe(sector);
    rotation = next;
  }
});
test("empty wheels and invalid sectors cannot start a spin", () => {
  expect(() => nextWheelRotation(0, 0, 0)).toThrow();
  expect(() => nextWheelRotation(0, -1, 6)).toThrow();
  expect(() => nextWheelRotation(0, 6, 6)).toThrow();
});