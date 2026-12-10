import { describe, expect, it } from "vitest";
import { CATEGORY_EXTRAS, extraProductIdsForCategory, extrasInsertAt, withExtraProducts } from "@/lib/category-extras";
import { FALLBACK_CATEGORY_SLUGS, getLandingPage, LANDING_PAGES, landingPagesForCategoryListing } from "@/lib/landing-pages";

describe("category extras", () => {
  it("only names known categories", () => {
    for (const slug of Object.keys(CATEGORY_EXTRAS)) expect(FALLBACK_CATEGORY_SLUGS).toContain(slug);
  });

  it("shows the cameras and drones under audio and video too, GoPro first", () => {
    const gopro = getLandingPage("gopro-kamere")!;
    const dji = getLandingPage("dji")!;
    const ids = extraProductIdsForCategory("audio-video-oprema");
    expect(ids.slice(0, gopro.brandProductIds.length)).toEqual(gopro.brandProductIds);
    // Every DJI camera and drone, not the power station.
    for (const id of dji.brandProductIds.slice(0, -1)) expect(ids).toContain(id);
    expect(ids).toContain("6a8d2c0d-7466-410d-8f4e-779021cf6b67"); // Insta360 X5
    expect(ids).toContain("3ca30b42-088a-49ba-b5b4-9093da7a50e8"); // Insta360 GO 3
    expect(new Set(ids).size).toBe(ids.length);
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
  it("links JBL, GoPro and DJI from audio and video", () => {
    const jbl = getLandingPage("jbl-zvucnici")!;
    const listed = [...jbl.brandProductIds, ...extraProductIdsForCategory("audio-video-oprema")];
    expect(landingPagesForCategoryListing("audio-video-oprema", listed).map((l) => l.slug)).toEqual([
      "jbl-zvucnici",
      "gopro-kamere",
      "dji",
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
