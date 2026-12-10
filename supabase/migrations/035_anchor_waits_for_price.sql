-- Anchor price trigger (migration 030): wait for a real price.
--
-- New products go in as drafts with price_per_7days = 0, because the column
-- is NOT NULL and the owner enters prices in admin. The old trigger stamped
-- the anchor the moment a product became active, so a product switched on
-- before its prices were filled in would carry "Cijena na ...: 0 €" for good.
--
-- New rule: the anchor is stamped once, on the first save where the product
-- is active, has no anchor yet and has a 7-day price above 0. A product
-- activated at 0 gets its anchor as soon as its price is entered. Products
-- that already have an anchor are never touched.

CREATE OR REPLACE FUNCTION public.products_set_anchor_price()
RETURNS trigger
LANGUAGE plpgsql
AS $fn$
BEGIN
  IF NEW.is_active
     AND NEW.anchor_price_date IS NULL
     AND coalesce(NEW.price_per_7days, 0) > 0 THEN
    NEW.anchor_price_per_day   := NEW.price_per_day;
    NEW.anchor_price_per_3days := NEW.price_per_3days;
    NEW.anchor_price_per_7days := NEW.price_per_7days;
    NEW.anchor_price_date      := (now() AT TIME ZONE 'Europe/Zagreb')::date;
  END IF;
  RETURN NEW;
END;
$fn$;
