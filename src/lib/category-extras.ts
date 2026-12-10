/**
 * Products a category shows besides the ones whose primary category it is.
 *
 * A product has one primary category (products.category_id): it drives the
 * breadcrumb, the related products and the redirect of a deactivated product.
 * Some products belong in a second category from the visitor's point of view,
 * e.g. the cameras and drones under "Audio i video oprema", where GoPro lived
 * before "Kamere i dronovi" existed and where visitors still look for it
 * (owner, 2026-12-10). They are listed here by id, in display order.
 *
 * Brand pages (/najam/gopro-kamere, jbl-zvucnici, dji, karcher) come on top
 * of this: they are extra entry points, never a product's only home. Every
 * brand product keeps a regular category, and a category that lists a brand
 * product also shows a link to that brand page (see landingPagesForProducts).
 *
 * Kept in code like the brand hubs (src/lib/landing-pages.ts): a handful of
 * entries, no admin screen needed. Move to a join table if it grows.
 */
const GOPRO_13 = "77780245-5e25-413a-8526-9c522fb9c998"; // gopro-hero-13-black-najam
const GOPRO_10 = "dd891356-359f-480f-9601-fd612fe41247"; // gopro-hero-10-black-kamera-najam
const INSTA_X5 = "6a8d2c0d-7466-410d-8f4e-779021cf6b67"; // insta360-x5-360-kamera-najam
const DJI_ACTION_5 = "8a216d33-8485-45c5-b75d-79735b34c09f"; // dji-osmo-action-5-pro-najam
const INSTA_GO3 = "3ca30b42-088a-49ba-b5b4-9093da7a50e8"; // insta360-go-3-mini-kamera-najam
const DJI_POCKET_3 = "176566e9-c50c-43d7-891c-ed1779b591ad"; // dji-osmo-pocket-3-najam
const DJI_NEO = "f188072d-4881-4396-88b6-a9927602921d"; // dji-neo-motion-fly-more-combo-najam
const DJI_MINI_2 = "34eae4aa-b521-4b8c-a701-7d825219c01f"; // dji-mini-2-dron-fly-more-najam

export interface CategoryExtras {
  /** Product ids, in display order. */
  ids: string[];
  /**
   * Where the extras go in the category's list: after this many of its own
   * products. Omit to put them at the end. On "Audio i video oprema" GoPro
   * was the last of 11 cards, which visitors missed.
   */
  insertAt?: number;
}

export const CATEGORY_EXTRAS: Record<string, CategoryExtras> = {
  // Rows two and three on desktop (4 cards a row), right after the first row:
  // GoPro first, then the cameras the owner wants to push, then drones.
  "audio-video-oprema": {
    ids: [GOPRO_13, GOPRO_10, INSTA_X5, DJI_ACTION_5, INSTA_GO3, DJI_POCKET_3, DJI_NEO, DJI_MINI_2],
    insertAt: 4,
  },
};

export function extraProductIdsForCategory(categorySlug: string): string[] {
  return CATEGORY_EXTRAS[categorySlug]?.ids ?? [];
}

export function extrasInsertAt(categorySlug: string): number | undefined {
  return CATEGORY_EXTRAS[categorySlug]?.insertAt;
}

/**
 * Category's own products with its extras placed at `insertAt` (or at the
 * end), in config order, skipping extras that are missing (inactive) or
 * already present.
 */
export function withExtraProducts<T extends { id: string }>(
  own: T[],
  extras: T[],
  extraIds: string[],
  insertAt?: number
): T[] {
  const seen = new Set(own.map((p) => p.id));
  const byId = new Map(extras.map((p) => [p.id, p]));
  const added: T[] = [];
  for (const id of extraIds) {
    const p = byId.get(id);
    if (p && !seen.has(id)) {
      seen.add(id);
      added.push(p);
    }
  }
  const at = insertAt === undefined ? own.length : Math.max(0, Math.min(insertAt, own.length));
  return [...own.slice(0, at), ...added, ...own.slice(at)];
}
