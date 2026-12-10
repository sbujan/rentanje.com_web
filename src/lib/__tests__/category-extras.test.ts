import { describe, expect, it } from "vitest";
import { CATEGORY_EXTRAS, extraProductIdsForCategory, extrasInsertAt, withExtraProducts } from "@/lib/category-extras";
import { FALLBACK_CATEGORY_SLUGS, getLandingPage, LANDING_PAGES, landingPagesForCategoryListing } from "@/lib/landing-pages";

describe("category extras", () => {
  it("only names known categories", () => {
    for (const slug of Object.keys(CATEGORY_EXTRAS)) expect(FALLBACK_CATEGORY_SLUGS).toContain(slug);
  });

  it("shows the GoPro cameras under audio and video too, early in the list", () => {
    const gopro = getLandingPage("gopro-kamere")!;
    expect(extraProductIdsForCategory("audio-video-oprema")).toEqual(gopro.brandProductIds);
    expect(extrasInsertAt("audio-video-oprema")).toBe(4);
    expect(extraProductIdsForCategory("kamp-outdoor")).toEqual([]);
    expect(extrasInsertAt("kamp-outdoor")).toBeUndefined();
  });

  it("appends extras after the category's own products, in config order, without duplicates", () => {
    const own = [{ id: "a" }, { id: "b" }];
    const extras = [{ id: "y" }, { id: "x" }, { id: "b" }];
    expect(withExtraProducts(own, extras, ["x", "y", "b", "missing"]).map((p) => p.id)).toEqual(["a", "b", "x", "y"]);
    expect(withExtraProducts(own, [], ["x"]).map((p) => p.id)).toEqual(["a", "b"]);
  });

  it("places extras at insertAt, clamped to the list", () => {
    const own = [{ id: "a" }, { id: "b" }, { id: "c" }];
    const extras = [{ id: "x" }];
    expect(withExtraProducts(own, extras, ["x"], 1).map((p) => p.id)).toEqual(["a", "x", "b", "c"]);
    expect(withExtraProducts(own, extras, ["x"], 0).map((p) => p.id)).toEqual(["x", "a", "b", "c"]);
    expect(withExtraProducts(own, extras, ["x"], 99).map((p) => p.id)).toEqual(["a", "b", "c", "x"]);
  });
});

describe("brand pages on category pages", () => {
  // Brand pages are extra entry points: every category that lists a brand's
  // product links to that brand page, not only the brand page's parent.
  it("links GoPro and JBL from audio and video", () => {
    const gopro = getLandingPage("gopro-kamere")!;
    const jbl = getLandingPage("jbl-zvucnici")!;
    const listed = [...jbl.brandProductIds, ...gopro.brandProductIds];
    expect(landingPagesForCategoryListing("audio-video-oprema", listed).map((l) => l.slug)).toEqual([
      "jbl-zvucnici",
      "gopro-kamere",
    ]);
  });

  it("links DJI from camping when DJI Power is listed there, and never repeats a hub", () => {
    const dji = getLandingPage("dji")!;
    const power = dji.brandProductIds[dji.brandProductIds.length - 1];
    expect(landingPagesForCategoryListing("kamp-outdoor", [power]).map((l) => l.slug)).toEqual(["dji"]);
    const all = LANDING_PAGES.flatMap((l) => l.brandProductIds);
    const slugs = landingPagesForCategoryListing("kamere-i-dronovi", all).map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.slice(0, 2)).toEqual(["gopro-kamere", "dji"]);
  });
});
