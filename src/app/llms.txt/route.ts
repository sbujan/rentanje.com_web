import { createPublicClient } from "@/lib/supabase/server";
import { LANDING_PAGES } from "@/lib/landing-pages";
import { effectiveDailyRate } from "@/lib/pricing";

export const revalidate = 3600;

const BASE = "https://rentanje.com";

export async function GET() {
  // Cookie-free anon client so `revalidate` actually applies (cookies() would
  // force this route dynamic). Categories have a public read RLS policy.
  const supabase = createPublicClient();
  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase.from("categories").select("slug, name, seo_description").order("name"),
    supabase
      .from("products")
      .select("slug, name, short_desc, price_per_day, price_per_3days, price_per_7days, min_rental_days")
      .eq("is_active", true)
      .order("name"),
  ]);

  // One line per product with its starting price: what an AI assistant needs
  // to answer "najam X u Zagrebu" and link the right page.
  const productLines = (products ?? [])
    .map((p) => {
      const rate = effectiveDailyRate(p);
      const price =
        p.min_rental_days > 1 && p.price_per_3days != null
          ? `${p.price_per_3days} € za 3 dana`
          : `od ${rate} €/dan`;
      const desc = p.short_desc?.trim().replace(/\s+/g, " ");
      return `- [${p.name}](${BASE}/najam/${p.slug}): ${price}${desc ? `. ${desc}` : ""}`;
    })
    .join("\n");

  const categoryLines = (categories ?? [])
    .map((c) => {
      const raw = c.seo_description?.trim();
      const desc = raw && raw.length > 140 ? `${raw.slice(0, 137)}...` : raw;
      return desc
        ? `- [${c.name}](${BASE}/najam/${c.slug}): ${desc}`
        : `- [${c.name}](${BASE}/najam/${c.slug})`;
    })
    .join("\n");

  // Brand hubs use their intro, which carries no price placeholder.
  const hubLines = LANDING_PAGES.map(
    (l) => `- [${l.h1}](${BASE}/najam/${l.slug}): ${l.intro}`
  ).join("\n");

  const body = `# Rentanje

> Croatian equipment rental: drones, cameras, sound systems, grills, camping gear, event equipment. Pickup in Zagreb or delivery across Zagreb and surroundings.

## Browse

- [Sva oprema](${BASE}/oprema): Complete rental catalog
- [Paketi](${BASE}/paketi): Curated experience bundles
- [Blog](${BASE}/blog): Rental guides and articles

## Popular

${hubLines}

## Categories

${categoryLines}

## Products

All prices in EUR, rental in Zagreb with pickup at Naserov trg 4 or delivery in Zagreb and surroundings.

${productLines}

## Information

- [O nama](${BASE}/o-nama): About Rentanje
- [Kontakt](${BASE}/kontakt): Contact information
- [Upit / rezervacija](${BASE}/upit): Booking inquiry form
- [Uvjeti korištenja](${BASE}/uvjeti-koristenja): Terms of service
- [Uvjeti odgovornosti](${BASE}/uvjeti-odgovornosti): Liability terms
- [Privatnost](${BASE}/privatnost): Privacy policy
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
