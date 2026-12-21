"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
import { hr } from "date-fns/locale";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore, CartItem } from "@/lib/cart";
import { SITE_PHONE, SITE_PHONE_HREF } from "@/lib/site";
import { resolveDelivery, DELIVERY_AREA_NOTE } from "@/lib/delivery";
import { nameSchema, phoneSchema } from "@/lib/contact-fields";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import { sumAnchorPrices } from "@/lib/anchor-price";
import AnchorPriceNote from "@/components/public/AnchorPriceNote";
import {
  gtagEvent,
  trackBeginCheckout,
  trackViewCart,
  trackRemoveFromCart,
  trackPromoApplied,
  trackGenerateLead,
  trackPhoneClick,
} from "@/lib/gtag";
import { Trash2, ShoppingBag, ChevronRight, Loader2, Phone, Tag, X } from "lucide-react";

const schema = z
  .object({
    // Same rules as the server (src/lib/contact-fields.ts) so the user sees
    // the reason inline instead of a generic 422.
    name: nameSchema,
    email: z.string().email("Unesite ispravnu e-mail adresu"),
    phone: phoneSchema,
    wants_delivery: z.boolean().optional(),
    delivery_address: z.string().optional(),
    note: z.string().optional(),
    agree: z.literal(true, { errorMap: () => ({ message: "Morate prihvatiti uvjete" }) }),
  })
  .refine(
    (d) => !d.wants_delivery || (d.delivery_address && d.delivery_address.trim().length >= 5),
    { message: "Unesite adresu dostave", path: ["delivery_address"] }
  );

type FormData = z.infer<typeof schema>;

function CartItemRow({ item, onRemove }: { item: CartItem; onRemove: () => void }) {
  const start = parseISO(item.rentalStart);
  const end = parseISO(item.rentalEnd);

  return (
    <div className="flex gap-4 py-4">
      {item.heroImage ? (
        <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0 bg-gray-100">
          <Image src={item.heroImage} alt={item.productName} fill className="object-cover" />
        </div>
      ) : (
        <div className="h-16 w-16 rounded-md bg-gray-100 flex-shrink-0 flex items-center justify-center">
          <ShoppingBag className="h-6 w-6 text-gray-300" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <Link href={`/najam/${item.slug}`} className="font-semibold text-brand-text hover:underline text-sm truncate block">
          {item.productName}
        </Link>
        <div className="text-xs text-brand-muted mt-0.5 space-y-0.5">
          <p>
            {format(start, "d. MMM", { locale: hr })} - {format(end, "d. MMM yyyy", { locale: hr })}
            {" "}· {item.days} {item.days === 1 ? "dan" : "dana"}
          </p>
          <p>
            {item.qty > 1 ? `${item.qty} kom · ` : ""}Cijena: {formatPrice(item.totalPrice)}
          </p>
          <AnchorPriceNote date={item.anchorDate} amount={item.anchorPrice} />
          {item.depositAmount > 0 && (
            <p className="text-amber-600">Depozit: {formatPrice(item.depositAmount)}</p>
          )}
        </div>
      </div>

      <button
        onClick={onRemove}
        aria-label="Ukloni iz košarice"
        className="self-start text-gray-400 hover:text-red-500 transition-colors mt-1"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    removeItem,
    removeBundle,
    clearCart,
    promoCode,
    discount,
    applyPromo,
    clearPromo,
  } = useCartStore();
  const [submitting, setSubmitting] = useState(false);
  // Synchronous lock: `submitting` state lags a render behind, so a fast
  // double-click could fire onSubmit twice and create duplicate inquiries.
  const submitLock = useRef(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [promoInput, setPromoInput] = useState("");
  // Collapsed by default — an always-open coupon field sends users hunting
  // for codes off-site.
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoChecking, setPromoChecking] = useState(false);
  const [promoMessage, setPromoMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const wantsDelivery = watch("wants_delivery") ?? false;

  // Per-product delivery. Cart items carry a snapshot from when they were
  // added, but fees can change in admin and carts persisted before this
  // feature have none, so re-read the live values once per cart composition.
  // The server recomputes everything anyway; this only drives the UI.
  const [freshDelivery, setFreshDelivery] = useState<Record<
    string,
    { available: boolean; fee: number }
  > | null>(null);
  const productIdsKey = Array.from(new Set(items.map((i) => i.productId))).sort().join(",");
  useEffect(() => {
    if (!productIdsKey) return;
    let cancelled = false;
    const supabase = createClient();
    supabase
      .from("products")
      .select("id, delivery_available, delivery_fee")
      .in("id", productIdsKey.split(","))
      .then(({ data, error }) => {
        if (cancelled || error || !data) return;
        setFreshDelivery(
          Object.fromEntries(
            data.map((p) => [
              p.id,
              { available: p.delivery_available, fee: Number(p.delivery_fee ?? 0) },
            ])
          )
        );
      });
    return () => {
      cancelled = true;
    };
  }, [productIdsKey]);

  const deliveryQuote = resolveDelivery(
    items.map((i) => ({
      productName: i.productName,
      deliveryAvailable: freshDelivery?.[i.productId]?.available ?? i.deliveryAvailable,
      deliveryFee: freshDelivery?.[i.productId]?.fee ?? i.deliveryFee,
    }))
  );
  // Only quote a number once we have real data for every line, so a legacy
  // cart never flashes "(besplatno)" before the fetch lands.
  const deliveryFeeKnown =
    freshDelivery !== null || items.every((i) => typeof i.deliveryFee === "number");

  // The cart may change into one that can't be delivered (pickup-only item
  // added in another tab, admin flipped a flag). Drop the stale tick.
  useEffect(() => {
    if (wantsDelivery && !deliveryQuote.available) setValue("wants_delivery", false);
  }, [wantsDelivery, deliveryQuote.available, setValue]);

  // Group items: standalone items + items per bundleId
  const standaloneItems = items.filter((i) => !i.bundleId);
  const bundleGroups = items.reduce<Record<string, { name: string; items: CartItem[]; discount: number }>>((acc, i) => {
    if (!i.bundleId) return acc;
    if (!acc[i.bundleId]) {
      acc[i.bundleId] = { name: i.bundleName ?? "Paket", items: [], discount: 0 };
    }
    acc[i.bundleId].items.push(i);
    acc[i.bundleId].discount += i.bundleDiscountAmount ?? 0;
    return acc;
  }, {});
  const bundleEntries = Object.entries(bundleGroups);

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);
  const bundleDiscountTotal = bundleEntries.reduce((sum, [, g]) => sum + g.discount, 0);
  // Anchor counterpart of the rental subtotal (before discounts, deposit and
  // delivery): shown only when every line carries one for the same date.
  const anchorSubtotal = sumAnchorPrices(
    items.map((i) => (i.anchorDate && i.anchorPrice != null ? { date: i.anchorDate, amount: i.anchorPrice } : null))
  );
  const totalDeposit = items.reduce((sum, i) => sum + i.depositAmount, 0);
  const deliveryFee = wantsDelivery && deliveryQuote.available ? deliveryQuote.fee : 0;
  const promoDiscount = promoCode ? discount : 0;
  const grandTotal =
    Math.max(0, subtotal - bundleDiscountTotal - promoDiscount) + totalDeposit + deliveryFee;
  const rentalDays = items[0]?.days ?? 0;

  // Fire begin_checkout + view_cart once per cart-page visit, after the
  // persisted cart has hydrated from localStorage.
  const checkoutTracked = useRef(false);
  useEffect(() => {
    if (checkoutTracked.current || items.length === 0) return;
    checkoutTracked.current = true;
    const eventItems = items.map((i) => ({
      id: i.productId,
      name: i.productName,
      price: i.totalPrice,
    }));
    trackViewCart(grandTotal, eventItems);
    trackBeginCheckout(grandTotal, eventItems);
  }, [items, grandTotal]);

  async function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    if (!promoInput.trim()) return;
    setPromoChecking(true);
    setPromoMessage(null);
    try {
      const res = await fetch("/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: promoInput.trim().toUpperCase(),
          rentalDays,
          items: items.map((i) => ({
            productId: i.productId,
            totalPrice: i.totalPrice,
            bundleId: i.bundleId ?? null,
          })),
        }),
      });
      const json = await res.json();
      if (json.ok) {
        applyPromo(json.code, json.discount);
        trackPromoApplied(json.code, json.discount);
        setPromoMessage({ type: "ok", text: `Primijenjen kod: -${json.discount.toFixed(0)} €` });
        setPromoInput("");
      } else {
        setPromoMessage({ type: "err", text: json.error ?? "Greška pri provjeri promo koda." });
      }
    } catch {
      setPromoMessage({ type: "err", text: "Greška pri provjeri promo koda." });
    } finally {
      setPromoChecking(false);
    }
  }

  function handleClearPromo() {
    clearPromo();
    setPromoMessage(null);
  }

  async function onSubmit(data: FormData) {
    if (submitLock.current) return;
    submitLock.current = true;
    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items,
          delivery_type: data.wants_delivery ? "delivery" : "pickup",
          promo_code: promoCode ?? undefined,
        }),
      });

      if (!res.ok) {
        let message = "Greška pri slanju upita.";
        try {
          const j = await res.json();
          if (j && typeof j.error === "string") message = j.error;
          if (j && Array.isArray(j.conflicts) && j.conflicts.length > 0) {
            const lines = j.conflicts
              .map((c: { productName?: string; dates?: string[] }) => {
                const dates = (c.dates ?? [])
                  .map((d) => format(parseISO(d), "d. MMM yyyy", { locale: hr }))
                  .join(", ");
                return `${c.productName ?? "Proizvod"}: ${dates}`;
              })
              .join("\n");
            message = `Sljedeći termini više nisu dostupni:\n${lines}\n\nVratite se u košaricu i odaberite drugi period.`;
          }
        } catch (parseErr) {
          console.warn("inquiry error response was not JSON:", parseErr);
        }
        throw new Error(message);
      }

      const { inquiryId } = await res.json();
      trackGenerateLead(inquiryId, grandTotal, {
        itemsCount: items.length,
        deliveryType: data.wants_delivery ? "delivery" : "pickup",
      });
      clearCart();
      router.push("/hvala");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Greška pri slanju upita. Pokušajte ponovo.";
      setServerError(message);
      // Only release the lock on failure so the user can retry. On success the
      // page navigates to /hvala and should stay locked until it unmounts.
      submitLock.current = false;
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <ShoppingBag className="h-16 w-16 mx-auto text-gray-200 mb-4" />
        <h1 className="font-display text-2xl font-bold text-brand-text mb-2">
          Vaša košarica je prazna
        </h1>
        <p className="text-brand-muted mb-6">Dodajte opremu i pošaljite upit.</p>
        <Link
          href="/oprema"
          className="inline-flex items-center gap-1.5 bg-brand-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Pregledaj opremu <ChevronRight className="h-4 w-4" />
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-brand-muted mb-6">
        <Link href="/" className="hover:text-brand-primary">Početna</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-brand-text font-medium">Upit za iznajmljivanje</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-brand-text mb-8">
        Upit za iznajmljivanje
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-brand-text">Vaši podaci</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brand-text mb-1">
                  Ime i prezime *
                </label>
                <input
                  {...register("name")}
                  className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  placeholder="Ana Anić"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-text mb-1">
                  E-mail *
                </label>
                <input
                  {...register("email")}
                  type="email"
                  className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  placeholder="ana@example.com"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-text mb-1">
                Broj telefona *
              </label>
              <input
                {...register("phone")}
                type="tel"
                className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                placeholder="+385 91 234 5678"
              />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
            </div>

            <div className="bg-brand-light/50 rounded-lg p-4 space-y-3">
              <label
                className={`flex items-start gap-2.5 ${
                  deliveryQuote.available ? "cursor-pointer" : "cursor-not-allowed opacity-60"
                }`}
              >
                <input
                  {...register("wants_delivery")}
                  type="checkbox"
                  disabled={!deliveryQuote.available}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-primary accent-brand-primary disabled:cursor-not-allowed"
                />
                <span className="text-sm text-brand-text">
                  <span className="font-semibold">Želim dostavu</span>
                  {deliveryQuote.available && deliveryFeeKnown && (
                    <span className="text-brand-muted font-normal">
                      {" "}
                      {deliveryQuote.fee > 0 ? `(+${formatPrice(deliveryQuote.fee)})` : "(besplatno)"}
                    </span>
                  )}
                  <p className="text-xs text-brand-muted mt-0.5">{DELIVERY_AREA_NOTE}</p>
                </span>
              </label>

              {!deliveryQuote.available && (
                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                  Dostava nije moguća za: <strong>{deliveryQuote.blockedBy.join(", ")}</strong>.
                  Tu opremu preuzimate osobno, pa je za cijeli upit dostupno samo preuzimanje.
                </p>
              )}

              {wantsDelivery && deliveryQuote.available && (
                <div>
                  <label className="block text-sm font-medium text-brand-text mb-1">
                    Adresa dostave *
                  </label>
                  <input
                    {...register("delivery_address")}
                    className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary bg-white"
                    placeholder="Ilica 1, Zagreb"
                  />
                  {errors.delivery_address && (
                    <p className="text-xs text-red-500 mt-1">{errors.delivery_address.message}</p>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-text mb-1">
                Napomena
                <span className="text-brand-muted font-normal ml-1">(opcionalno)</span>
              </label>
              <textarea
                {...register("note")}
                rows={3}
                className="w-full px-3 py-2 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none"
                placeholder="Posebni zahtjevi, pitanja..."
              />
            </div>

            <label className="flex gap-2.5 items-start cursor-pointer">
              <input
                {...register("agree")}
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-primary accent-brand-primary"
              />
              <span className="text-sm text-brand-muted leading-snug">
                Prihvaćam{" "}
                <Link href="/uvjeti-koristenja" className="text-brand-primary underline">
                  uvjete korištenja
                </Link>{" "}
                i slažem se da me kontaktirate radi potvrde upita. *
              </span>
            </label>
            {errors.agree && (
              <p className="text-xs text-red-500 -mt-2">{errors.agree.message}</p>
            )}
          </div>

          {serverError && (
            <div className="bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm text-red-700 whitespace-pre-line">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white py-3 px-6 rounded-lg font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Šaljem upit...
              </>
            ) : (
              "Pošalji upit"
            )}
          </button>

          <p className="text-xs text-center text-brand-muted">
            Slanje upita je besplatno i ne obvezuje vas. Najam je potvrđen kad vam pisano potvrdimo termin, a javljamo se u roku od 1 radnog dana.
          </p>

          <Link
            href="/oprema"
            className="block w-full text-center border-2 border-brand-primary text-brand-primary font-semibold py-2.5 rounded-lg hover:bg-brand-light transition-colors"
          >
            ← Želim iznajmiti još proizvoda
          </Link>
        </form>

        {/* ORDER SUMMARY */}
        <div className="lg:sticky lg:top-20 lg:self-start space-y-4">
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="font-display font-bold text-lg text-brand-text mb-4">
              Pregled košarice
            </h2>

            <div className="divide-y divide-gray-50">
              {standaloneItems.map((item) => (
                <CartItemRow
                  key={item.productId}
                  item={item}
                  onRemove={() => {
                    trackRemoveFromCart({
                      id: item.productId,
                      name: item.productName,
                      price: item.totalPrice,
                    });
                    removeItem(item.productId);
                  }}
                />
              ))}
              {bundleEntries.map(([bundleId, group]) => (
                <div key={bundleId} className="py-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold text-brand-primary uppercase tracking-wider">
                      Paket: {group.name}
                    </p>
                    <button
                      onClick={() => {
                        gtagEvent("remove_from_cart", {
                          currency: "EUR",
                          value: group.items.reduce((s, i) => s + i.totalPrice, 0),
                          items: group.items.map((i) => ({
                            item_id: i.productId,
                            item_name: i.productName,
                            price: i.totalPrice,
                          })),
                        });
                        removeBundle(bundleId);
                      }}
                      aria-label="Ukloni paket iz košarice"
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="pl-3 border-l-2 border-brand-primary/20 space-y-2">
                    {group.items.map((item) => (
                      <div key={item.productId + bundleId} className="text-sm">
                        <p className="font-medium text-brand-text">
                          {item.productName} <span className="text-xs text-brand-muted">× {item.qty}</span>
                        </p>
                        <p className="text-xs text-brand-muted">
                          {formatPrice(item.totalPrice)}
                          {item.depositAmount > 0 && (
                            <span className="text-amber-600"> · depozit {formatPrice(item.depositAmount)}</span>
                          )}
                        </p>
                        <AnchorPriceNote date={item.anchorDate} amount={item.anchorPrice} />
                      </div>
                    ))}
                  </div>
                  {group.discount > 0 && (
                    <p className="text-xs text-green-600 font-semibold mt-2">
                      Paket popust: -{formatPrice(group.discount)}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-brand-muted">Iznajmljivanje</span>
                <span className="font-medium text-brand-text">{formatPrice(subtotal)}</span>
              </div>
              <AnchorPriceNote date={anchorSubtotal?.date} amount={anchorSubtotal?.amount} className="text-right -mt-1" />
              {bundleDiscountTotal > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Paket popust</span>
                  <span className="font-medium text-green-600">- {formatPrice(bundleDiscountTotal)}</span>
                </div>
              )}
              {promoDiscount > 0 && promoCode && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 flex items-center gap-1">
                    <Tag className="h-3 w-3" /> Promo {promoCode}
                  </span>
                  <span className="font-medium text-green-600">- {formatPrice(promoDiscount)}</span>
                </div>
              )}
              {totalDeposit > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-amber-600">Depozit (povratni)</span>
                  <span className="font-medium text-amber-700">{formatPrice(totalDeposit)}</span>
                </div>
              )}
              {wantsDelivery && deliveryQuote.available && (
                <div className="flex justify-between text-sm">
                  <span className="text-brand-muted">Dostava</span>
                  <span className="font-medium text-brand-text">
                    {deliveryFee > 0 ? formatPrice(deliveryFee) : "Besplatno"}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-gray-100">
                <span className="font-bold text-brand-text">Ukupno</span>
                <span className="font-bold text-brand-text text-lg">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Promo code */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              {promoCode ? (
                <div className="flex items-center justify-between bg-green-50 rounded-md px-3 py-2 text-sm">
                  <span className="flex items-center gap-2 text-green-700 font-medium">
                    <Tag className="h-4 w-4" />
                    {promoCode}
                    <span className="text-green-600 font-normal">(-{formatPrice(promoDiscount)})</span>
                  </span>
                  <button
                    onClick={handleClearPromo}
                    className="text-green-700 hover:text-red-500 transition-colors"
                    aria-label="Ukloni promo kod"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : !promoOpen ? (
                <button
                  type="button"
                  onClick={() => setPromoOpen(true)}
                  className="text-xs text-brand-muted underline hover:text-brand-primary transition-colors"
                >
                  Imate promo kod?
                </button>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <label className="block text-xs text-brand-muted font-medium">
                    Imate promo kod?
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder="LJETO10"
                      className="flex-1 h-9 px-3 rounded-md border border-gray-200 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                    <button
                      type="submit"
                      disabled={promoChecking || !promoInput.trim()}
                      className="px-3 h-9 bg-brand-text text-white rounded-md text-sm font-medium hover:opacity-90 disabled:opacity-50"
                    >
                      {promoChecking ? <Loader2 className="h-4 w-4 animate-spin" /> : "Primijeni"}
                    </button>
                  </div>
                  {promoMessage && (
                    <p
                      className={`text-xs ${promoMessage.type === "ok" ? "text-green-600" : "text-red-500"}`}
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Phone CTA */}
          <div className="bg-brand-light rounded-xl px-5 py-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="h-5 w-5 text-brand-primary" />
            </div>
            <div>
              <p className="text-xs text-brand-muted">Nazovite nas!</p>
              <a
                href={SITE_PHONE_HREF}
                onClick={trackPhoneClick}
                className="font-bold text-brand-text hover:text-brand-primary transition-colors"
              >
                {SITE_PHONE}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
