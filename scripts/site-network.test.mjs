import { test, expect } from "bun:test";
import { networkPages, adjacentPages, relatedGuides } from "../src/lib/site-network.ts";
import { getSiteEntries } from "../src/lib/site-urls.ts";
import { guides } from "../src/data/guides.ts";

test("preserves every existing canonical URL in the navigation network", () => {
  expect(networkPages.map(p => p.path).sort()).toEqual(getSiteEntries().map(p => p.path).sort());
});
test("every public page has incoming links from two distinct pages", () => {
  for (const page of networkPages) {
    const incoming = networkPages.filter(source => adjacentPages(source.path).some(target => target.path === page.path));
    expect(incoming.length).toBe(2);
  }
});
test("navigation contains no empty, duplicate, self or excluded destinations", () => {
  const allowed = new Set(getSiteEntries().map(p => p.path));
  for (const page of networkPages) {
    const links = adjacentPages(page.path);
    expect(new Set(links.map(p => p.path)).size).toBe(links.length);
    for (const link of links) {
      expect(allowed.has(link.path)).toBe(true);
      expect(link.path).not.toBe(page.path);
      expect(link.path).not.toMatch(/^\/(provider|casino)\//);
    }
  }
});
test("all guides receive editorial links", () => {
  for (const guide of guides) {
    expect(guides.some(source => relatedGuides(source.path).some(target => target.path === guide.path))).toBe(true);
  }
});
test("Lottomatica review links to its payment guide", () => {
  expect(relatedGuides("/operatori/lottomatica").some(g => g.path === "/prelievo-lottomatica-postepay")).toBe(true);
});
test("unknown and single-page paths never yield empty links", () => {
  expect(adjacentPages("/unknown")).toEqual([]);
  expect(adjacentPages("/", [{path:"/",title:"Home"}])).toEqual([]);
});