"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { slugify } from "@/lib/utils";
import ImageUpload from "@/components/admin/ImageUpload";
import FaqEditor, { type FaqItem } from "@/components/admin/FaqEditor";
import type { Database } from "@/types/database";
import { saveProduct } from "./actions";
import { CATEGORY_EXTRAS } from "@/lib/category-extras";
import { LANDING_PAGES } from "@/lib/landing-pages";

type Product = Database["public"]["Tables"]["products"]["Row"];
type Category = Database["public"]["Tables"]["categories"]["Row"];
type Tag = Database["public"]["Tables"]["tags"]["Row"];

interface Props {
  product?: Product;
  categories: Category[];
  tags: Tag[];
  selectedTagIds?: string[];
  allProducts: { id: string; name: string }[];
  selectedRelatedIds?: string[];
}

const MAX_RELATED = 4;

export default function ProductForm({
  product,
  categories,
  tags,
  selectedTagIds = [],
  allProducts,
  selectedRelatedIds = [],
}: Props) {
  const router = useRouter();
  const isEdit = !!product;

  const [form, setForm] = useState({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    category_id: product?.category_id ?? "",
    short_desc: product?.short_desc ?? "",
    description: product?.description ?? "",
    min_rental_days: String(product?.min_rental_days ?? "1"),
    price_per_day: product?.price_per_day?.toString() ?? "",
    price_per_3days: product?.price_per_3days?.toString() ?? "",
    price_per_7days: product?.price_per_7days?.toString() ?? "",
    requires_deposit: product?.requires_deposit ?? false,
    deposit_amount: product?.deposit_amount?.toString() ?? "",
    deposit_note: product?.deposit_note ?? "",
    delivery_available: product?.delivery_available ?? true,
    delivery_fee: product?.delivery_fee?.toString() ?? "20",
    stock_qty: product?.stock_qty?.toString() ?? "1",
    weight_kg: product?.weight_kg?.toString() ?? "",
    dimensions_cm: product?.dimensions_cm ?? "",
    seo_title: product?.seo_title ?? "",
    seo_description: product?.seo_description ?? "",
    seo_keywords: product?.seo_keywords?.join(", ") ?? "",
    is_featured: product?.is_featured ?? false,
    faq: (product?.faq as FaqItem[] | null) ?? [],
    is_active: product?.is_active ?? true,
    sort_order: product?.sort_order?.toString() ?? "0",
    hero_image_url: product?.hero_image_url ?? "",
    hero_image_alt: product?.hero_image_alt ?? "",
    images: (product?.images as string[] | null) ?? [],
    image_alts: ((product?.image_alts as string[] | null) ?? []) as string[],
  });
  const [tagIds, setTagIds] = useState<string[]>(selectedTagIds);
  const [relatedIds, setRelatedIds] = useState<string[]>(selectedRelatedIds);
  const [relatedPick, setRelatedPick] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleNameChange(name: string) {
    setForm((f) => ({
      ...f,
      name,
      slug: isEdit ? f.slug : slugify(name),
    }));
  }

  function toggleTag(id: string) {
    setTagIds((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  }

  function validate(): string | null {
    const minDays = parseInt(form.min_rental_days);
    if (minDays === 1 && !form.price_per_day)
      return "Cijena za 1 dan je obavezna.";
    if (minDays <= 3 && !form.price_per_3days)
      return "Cijena za 3 dana je obavezna.";
    if (!form.price_per_7days) return "Cijena za 7 dana je obavezna.";
    // A deposit switched on with no amount shows nowhere on the site, while
    // the FAQ may still promise one (catalogue audit, 2026-12-21).
    if (form.requires_deposit && !(parseFloat(form.deposit_amount) > 0))
      return "Upišite iznos kaucije ili isključite \"Zahtijeva kauciju\".";
    if (form.delivery_available) {
      const fee = parseFloat(form.delivery_fee);
      if (form.delivery_fee.trim() === "" || Number.isNaN(fee) || fee < 0)
        return "Unesite cijenu dostave (0 za besplatnu dostavu).";
    }
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setLoading(true);

    const minDays = parseInt(form.min_rental_days) as 1 | 3 | 7;

    const payload = {
      name: form.name,
      slug: form.slug,
      category_id: form.category_id || null,
      short_desc: form.short_desc || null,
      description: form.description || null,
      min_rental_days: minDays,
      price_per_day: minDays === 1 ? parseFloat(form.price_per_day) : null,
      price_per_3days:
        minDays <= 3 ? parseFloat(form.price_per_3days) : null,
      price_per_7days: parseFloat(form.price_per_7days),
      requires_deposit: form.requires_deposit,
      deposit_amount: form.deposit_amount
        ? parseFloat(form.deposit_amount)
        : null,
      deposit_note: form.deposit_note || null,
      delivery_available: form.delivery_available,
      delivery_fee: Math.max(0, parseFloat(form.delivery_fee) || 0),
      stock_qty: parseInt(form.stock_qty) || 1,
      weight_kg: form.weight_kg ? parseFloat(form.weight_kg) : null,
      hero_image_url: form.hero_image_url || null,
      hero_image_alt: form.hero_image_alt.trim() || null,
      images: form.images.length > 0 ? form.images : null,
      // Pad image_alts to match images.length so index alignment is preserved.
      image_alts:
        form.images.length > 0
          ? form.images.map((_, i) => form.image_alts[i]?.trim() || null)
          : null,
      dimensions_cm: form.dimensions_cm || null,
      seo_title: form.seo_title || null,
      seo_description: form.seo_description || null,
      seo_keywords: form.seo_keywords
        ? form.seo_keywords.split(",").map((k) => k.trim()).filter(Boolean)
        : null,
      faq: form.faq,
      is_featured: form.is_featured,
      is_active: form.is_active,
      sort_order: parseInt(form.sort_order) || 0,
    };

    const result = await saveProduct({
      productId: product?.id,
      payload,
      tagIds,
      relatedIds,
    });

    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/admin/products");
    router.refresh();
  }

  function addRelated() {
    if (!relatedPick || relatedIds.length >= MAX_RELATED) return;
    if (relatedIds.includes(relatedPick)) return;
    setRelatedIds([...relatedIds, relatedPick]);
    setRelatedPick("");
  }

  function removeRelated(id: string) {
    setRelatedIds(relatedIds.filter((r) => r !== id));
  }

  const availableRelated = allProducts.filter(
    (p) => p.id !== product?.id && !relatedIds.includes(p.id)
  );

  const minDays = parseInt(form.min_rental_days);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {/* Basic info */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-brand-text">
          Osnovne informacije
        </h2>

        <div className="space-y-1.5">
          <Label htmlFor="name">Naziv *</Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="npr. JBL Partybox 310"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="slug">Slug (URL) *</Label>
          <Input
            id="slug"
            required
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            placeholder="jbl-partybox-310"
            className="font-mono text-sm"
          />
          <p className="text-xs text-brand-muted">
            /najam/{form.slug || "slug"}
          </p>
        </div>

        <div className="space-y-1.5">
          <Label>Kategorija</Label>
          <Select
            value={form.category_id}
            onValueChange={(v) => setForm((f) => ({ ...f, category_id: v }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Odaberi kategoriju" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {product && <AlsoShownIn productId={product.id} categories={categories} />}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="short_desc">Kratki opis</Label>
          <Textarea
            id="short_desc"
            value={form.short_desc}
            onChange={(e) =>
              setForm((f) => ({ ...f, short_desc: e.target.value }))
            }
            placeholder="Kratki opis koji se prikazuje na kartici proizvoda..."
            rows={2}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Opis (HTML)</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            placeholder="Puni opis proizvoda..."
            rows={6}
          />
          <p className="text-xs text-brand-muted">
            Tiptap editor dolazi u Phase 2. Zasad unesite HTML ili čisti tekst.
          </p>
        </div>

        {/* Tags */}
        <div className="space-y-1.5">
          <Label>Oznake</Label>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                className="px-3 py-1 rounded-full text-xs font-semibold border-2 transition-all"
                style={
                  tagIds.includes(tag.id)
                    ? {
                        backgroundColor: tag.color ?? "#6B7280",
                        borderColor: tag.color ?? "#6B7280",
                        color: "white",
                      }
                    : {
                        backgroundColor: "transparent",
                        borderColor: tag.color ?? "#6B7280",
                        color: tag.color ?? "#6B7280",
                      }
                }
              >
                {tag.name}
              </button>
            ))}
            {tags.length === 0 && (
              <p className="text-sm text-brand-muted">
                Nema oznaka. Dodajte ih u{" "}
                <a href="/admin/tags" className="underline">
                  Oznake
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-6">
        <div>
          <h2 className="font-display text-base font-semibold text-brand-text">
            Slike
          </h2>
          <p className="text-xs text-brand-muted mt-1">
            Slug se koristi kao naziv datoteke (npr. <code className="font-mono">{form.slug || "vespa-px-150"}-x8k2.jpg</code>) — bolje za SEO. Ispunite naziv proizvoda prije uploada.
          </p>
        </div>

        <div className="space-y-2">
          <ImageUpload
            label="Hero slika *"
            value={form.hero_image_url}
            onChange={(url) => setForm((f) => ({ ...f, hero_image_url: url }))}
            slugBase={form.slug}
            nameSuffix="hero"
            disabled={!form.slug}
            disabledHint="Prvo unesite naziv proizvoda."
          />
          <div className="space-y-1.5">
            <Label htmlFor="hero_image_alt">Alt tekst hero slike</Label>
            <Input
              id="hero_image_alt"
              value={form.hero_image_alt}
              onChange={(e) =>
                setForm((f) => ({ ...f, hero_image_alt: e.target.value }))
              }
              placeholder={form.name ? `npr. ${form.name} — iznajmljivanje u Splitu` : "Opišite što je na slici"}
              maxLength={120}
            />
            <p className="text-xs text-brand-muted">
              Kratki opis slike za Google i čitače ekrana. Ako ostavite prazno, koristi se naziv proizvoda.
            </p>
          </div>
        </div>

        {/* Gallery — additional images */}
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <div>
            <label className="text-sm font-medium text-brand-text">Dodatne slike (galerija)</label>
            <p className="text-xs text-brand-muted mt-0.5">Dodajte do 8 dodatnih slika. Prikazuju se na stranici proizvoda.</p>
          </div>

          {/* Thumbnails grid */}
          {form.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {form.images.map((url, i) => (
                <div key={`${url}-${i}`} className="space-y-2 rounded-md border border-gray-200 p-2">
                  <div className="relative group aspect-square rounded-md overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={form.image_alts[i] || `Slika ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          images: f.images.filter((_, idx) => idx !== i),
                          image_alts: f.image_alts.filter((_, idx) => idx !== i),
                        }))
                      }
                      // Always visible on touch (no hover to reveal it there);
                      // fades in on hover from `md` up.
                      className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-red-500 text-white text-sm font-bold flex items-center justify-center hover:bg-red-600 transition-opacity md:h-6 md:w-6 md:opacity-0 md:group-hover:opacity-100"
                      aria-label="Ukloni sliku"
                    >
                      ×
                    </button>
                  </div>
                  <Input
                    value={form.image_alts[i] ?? ""}
                    onChange={(e) =>
                      setForm((f) => {
                        const next = [...f.image_alts];
                        next[i] = e.target.value;
                        return { ...f, image_alts: next };
                      })
                    }
                    placeholder={`Alt tekst — slika ${i + 1}`}
                    maxLength={120}
                    className="text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Add new slot */}
          {form.images.length < 8 && (
            <ImageUpload
              label={form.images.length === 0 ? "Dodaj prvu sliku u galeriju" : "Dodaj sliku"}
              value=""
              onChange={(url) => {
                if (url) {
                  setForm((f) => ({
                    ...f,
                    images: [...f.images, url],
                    image_alts: [...f.image_alts, ""],
                  }));
                }
              }}
              slugBase={form.slug}
              nameSuffix={String(form.images.length + 1)}
              disabled={!form.slug}
              disabledHint="Prvo unesite naziv proizvoda."
            />
          )}

          {form.images.length >= 8 && (
            <p className="text-xs text-amber-600">Dosegnuli ste maksimum od 8 slika u galeriji.</p>
          )}
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-brand-text">
          Cijene i najam
        </h2>

        <div className="space-y-1.5">
          <Label>Minimalni period iznajmljivanja *</Label>
          <Select
            value={form.min_rental_days}
            onValueChange={(v) =>
              setForm((f) => ({ ...f, min_rental_days: v }))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 dan</SelectItem>
              <SelectItem value="3">3 dana</SelectItem>
              <SelectItem value="7">7 dana (tjedan)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="price_per_day">
              Cijena 1 dan (€){" "}
              {minDays === 1 && <span className="text-red-500">*</span>}
            </Label>
            <Input
              id="price_per_day"
              type="number"
              min={0}
              step="0.01"
              disabled={minDays > 1}
              value={form.price_per_day}
              onChange={(e) =>
                setForm((f) => ({ ...f, price_per_day: e.target.value }))
              }
              placeholder={minDays > 1 ? "N/A" : "25.00"}
              className={minDays > 1 ? "bg-gray-50 text-gray-400" : ""}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price_per_3days">
              Cijena 3 dana (€){" "}
              {minDays <= 3 && <span className="text-red-500">*</span>}
            </Label>
            <Input
              id="price_per_3days"
              type="number"
              min={0}
              step="0.01"
              disabled={minDays > 3}
              value={form.price_per_3days}
              onChange={(e) =>
                setForm((f) => ({ ...f, price_per_3days: e.target.value }))
              }
              placeholder={minDays > 3 ? "N/A" : "60.00"}
              className={minDays > 3 ? "bg-gray-50 text-gray-400" : ""}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price_per_7days">
              Cijena 7 dana (€) <span className="text-red-500">*</span>
            </Label>
            <Input
              id="price_per_7days"
              type="number"
              min={0}
              step="0.01"
              required
              value={form.price_per_7days}
              onChange={(e) =>
                setForm((f) => ({ ...f, price_per_7days: e.target.value }))
              }
              placeholder="100.00"
            />
          </div>
        </div>

        {/* Deposit */}
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="requires_deposit"
              checked={form.requires_deposit}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  requires_deposit: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
            />
            <Label htmlFor="requires_deposit">Zahtijeva kauciju</Label>
          </div>

          {form.requires_deposit && (
            <div className="grid grid-cols-1 gap-4 pl-4 sm:grid-cols-2 sm:pl-6">
              <div className="space-y-1.5">
                <Label htmlFor="deposit_amount">Iznos kaucije (€)</Label>
                <Input
                  id="deposit_amount"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.deposit_amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, deposit_amount: e.target.value }))
                  }
                  placeholder="100.00"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="deposit_note">Napomena o kauciji</Label>
                <Input
                  id="deposit_note"
                  value={form.deposit_note}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, deposit_note: e.target.value }))
                  }
                  placeholder="Kaucija se vraća po povratku..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Delivery */}
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="delivery_available"
              checked={form.delivery_available}
              onChange={(e) =>
                setForm((f) => ({ ...f, delivery_available: e.target.checked }))
              }
              className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
            />
            <Label htmlFor="delivery_available">Dostava moguća</Label>
          </div>

          {form.delivery_available ? (
            <div className="grid grid-cols-1 gap-4 pl-4 sm:grid-cols-2 sm:pl-6">
              <div className="space-y-1.5">
                <Label htmlFor="delivery_fee">Cijena dostave (€)</Label>
                <Input
                  id="delivery_fee"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.delivery_fee}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, delivery_fee: e.target.value }))
                  }
                  placeholder="20.00"
                />
                <p className="text-xs text-brand-muted">
                  0 znači besplatna dostava. Kad je u košarici više proizvoda,
                  naplaćuje se samo najviša cijena dostave među njima.
                </p>
              </div>
            </div>
          ) : (
            <p className="pl-4 text-xs text-brand-muted sm:pl-6">
              Kupac može odabrati samo osobno preuzimanje. Ako je ovaj proizvod
              u košarici, dostava nije moguća ni za ostale stavke u istom upitu.
            </p>
          )}
        </div>
      </div>

      {/* Stock & specs */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-brand-text">
          Zaliha i tehnički podaci
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="stock_qty">Ukupna količina</Label>
            <Input
              id="stock_qty"
              type="number"
              min={1}
              value={form.stock_qty}
              onChange={(e) =>
                setForm((f) => ({ ...f, stock_qty: e.target.value }))
              }
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="weight_kg">Težina (kg)</Label>
            <Input
              id="weight_kg"
              type="number"
              min={0}
              step="0.1"
              value={form.weight_kg}
              onChange={(e) =>
                setForm((f) => ({ ...f, weight_kg: e.target.value }))
              }
              placeholder="2.5"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dimensions_cm">Dimenzije (cm)</Label>
            <Input
              id="dimensions_cm"
              value={form.dimensions_cm}
              onChange={(e) =>
                setForm((f) => ({ ...f, dimensions_cm: e.target.value }))
              }
              placeholder="30x20x15"
            />
          </div>
        </div>
      </div>

      {/* SEO */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-brand-text">
          SEO
        </h2>

        <div className="space-y-1.5">
          <Label htmlFor="seo_title">SEO naslov</Label>
          <Input
            id="seo_title"
            value={form.seo_title}
            onChange={(e) =>
              setForm((f) => ({ ...f, seo_title: e.target.value }))
            }
            placeholder="JBL Partybox 310 – Iznajmljivanje | rentanje.com"
            maxLength={60}
          />
          <p className="text-xs text-brand-muted">
            {form.seo_title.length}/60 znakova
          </p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="seo_description">SEO opis (meta description)</Label>
          <Textarea
            id="seo_description"
            value={form.seo_description}
            onChange={(e) =>
              setForm((f) => ({ ...f, seo_description: e.target.value }))
            }
            placeholder="Iznajmite JBL Partybox 310 za vaš event. Pošaljite upit danas!"
            maxLength={160}
            rows={3}
          />
          <p className="text-xs text-brand-muted">
            {form.seo_description.length}/160 znakova
          </p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="seo_keywords">Ključne riječi (odvojene zarezom)</Label>
          <Input
            id="seo_keywords"
            value={form.seo_keywords}
            onChange={(e) =>
              setForm((f) => ({ ...f, seo_keywords: e.target.value }))
            }
            placeholder="iznajmljivanje zvučnika, najam bluetooth zvučnika, JBL za rent"
          />
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-brand-text">FAQ</h2>
          <p className="text-xs text-brand-muted mt-1">Često postavljena pitanja — prikazuju se na stranici proizvoda i pomažu Google, ChatGPT i Perplexity da razumiju sadržaj.</p>
        </div>
        <FaqEditor
          value={form.faq}
          onChange={(faq) => setForm((f) => ({ ...f, faq }))}
        />
      </div>

      {/* Related products */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-brand-text">Povezani proizvodi</h2>
          <p className="text-xs text-brand-muted mt-1">
            Prikazuju se na stranici proizvoda za upsell. Max {MAX_RELATED} proizvoda.
          </p>
        </div>

        {/* Selected chips */}
        {relatedIds.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {relatedIds.map((id) => {
              const p = allProducts.find((x) => x.id === id);
              if (!p) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-2 bg-brand-light text-brand-text text-sm px-3 py-1.5 rounded-full border border-brand-primary/20"
                >
                  {p.name}
                  <button
                    type="button"
                    onClick={() => removeRelated(id)}
                    className="text-brand-primary hover:text-brand-dark font-bold leading-none"
                    aria-label="Ukloni"
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>
        )}

        {/* Picker */}
        <div className="flex gap-2">
          <select
            value={relatedPick}
            onChange={(e) => setRelatedPick(e.target.value)}
            disabled={relatedIds.length >= MAX_RELATED}
            className="flex-1 h-10 px-3 rounded-md border border-gray-200 text-sm bg-white disabled:bg-gray-50 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            <option value="">Odaberi proizvod...</option>
            {availableRelated.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <Button
            type="button"
            onClick={addRelated}
            disabled={!relatedPick || relatedIds.length >= MAX_RELATED}
          >
            Dodaj
          </Button>
        </div>

        {relatedIds.length >= MAX_RELATED && (
          <p className="text-xs text-amber-600">Dosegnuli ste maksimum od {MAX_RELATED} povezanih proizvoda.</p>
        )}
      </div>

      {/* Settings */}
      <div className="bg-white rounded-lg shadow-card p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-brand-text">
          Postavke
        </h2>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) =>
                setForm((f) => ({ ...f, is_active: e.target.checked }))
              }
              className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
            />
            <span className="text-sm font-medium text-brand-text">Aktivno</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) =>
                setForm((f) => ({ ...f, is_featured: e.target.checked }))
              }
              className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
            />
            <span className="text-sm font-medium text-brand-text">
              Istaknuto (prikaži na početnoj)
            </span>
          </label>
        </div>

        <div className="space-y-1.5 max-w-xs">
          <Label htmlFor="sort_order">Redosljed</Label>
          <Input
            id="sort_order"
            type="number"
            min={0}
            value={form.sort_order}
            onChange={(e) =>
              setForm((f) => ({ ...f, sort_order: e.target.value }))
            }
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-md px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading
            ? "Spremanje..."
            : isEdit
            ? "Spremi promjene"
            : "Dodaj proizvod"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Odustani
        </Button>
      </div>
    </form>
  );
}

/**
 * Where else this product is listed besides its main category: extra
 * categories (src/lib/category-extras.ts) and brand pages
 * (src/lib/landing-pages.ts). Both live in code, so the owner cannot change
 * them here, but should see them.
 */
function AlsoShownIn({ productId, categories }: { productId: string; categories: Category[] }) {
  const extraCategories = Object.entries(CATEGORY_EXTRAS)
    .filter(([, extras]) => extras.ids.includes(productId))
    .map(([slug]) => categories.find((c) => c.slug === slug)?.name ?? slug);
  const brandPages = LANDING_PAGES.filter((l) => l.productIds.includes(productId)).map((l) => l.navLabel);
  if (extraCategories.length === 0 && brandPages.length === 0) return null;
  return (
    <p className="text-xs text-brand-muted">
      {extraCategories.length > 0 && <>Prikazuje se i u kategoriji: {extraCategories.join(", ")}. </>}
      {brandPages.length > 0 && <>Na stranici brenda: {brandPages.join(", ")}.</>}
    </p>
  );
}
