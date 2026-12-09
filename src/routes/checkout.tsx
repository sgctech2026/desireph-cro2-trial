import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCart, clearCart, setCart, setLeadEmail, clearLeadEmail, parseRestoreParam } from "@/lib/cartStore";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check, ChevronsUpDown, Loader2, RefreshCw, ChevronLeft, Lock, Smartphone, Truck, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { includedFreebies } from "@/components/desire/cro2/freebies";
import {
  fetchVariations,
  fetchProvinces as fetchPancakeProvinces,
  fetchDistricts,
  fetchCommunes,
  submitOrder,
  resolveSkuEntry,
  variationCache,
  type GeoItem,
} from "@/services/pancakeService";

export const Route = createFileRoute("/checkout")({
  // Opt-in: /checkout?from=cro2 (or cro3) shows the CRO checkout layout. Plain /checkout is unchanged.
  validateSearch: (search: Record<string, unknown>): { restore?: string; from?: "cro2" | "cro3" | "shop" } => ({
    restore: typeof search.restore === "string" ? search.restore : undefined,
    ...(search.from === "cro2" || search.from === "cro3" || search.from === "shop" ? { from: search.from } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Checkout - DESIRE" },
      { name: "description", content: "Complete your DESIRE order securely." },
    ],
  }),
  component: CheckoutPage,
});

/* ── Searchable Combobox ──────────────────────────────── */

function LocationCombobox({
  label,
  items,
  value,
  onChange,
  disabled,
  loading,
  error,
  onRetry,
  placeholder = "Select…",
}: {
  label: string;
  items: GeoItem[];
  value: GeoItem | null;
  onChange: (v: GeoItem) => void;
  disabled?: boolean;
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="form-field">
      <label className="form-label">
        {label}
        <span className="req">*</span>
      </label>
      {error ? (
        <button
          type="button"
          className="form-input flex items-center gap-2 text-left"
          onClick={onRetry}
          style={{ color: "var(--red, #c0392b)" }}
        >
          <RefreshCw size={14} /> Retry
        </button>
      ) : (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              role="combobox"
              aria-expanded={open}
              disabled={disabled || loading}
              className="form-input flex items-center justify-between text-left w-full"
              style={disabled ? { opacity: 0.5, cursor: "not-allowed" } : undefined}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" /> Loading…
                </span>
              ) : value ? (
                value.name
              ) : (
                <span style={{ color: "var(--mute)" }}>{placeholder}</span>
              )}
              <ChevronsUpDown size={14} style={{ opacity: 0.4 }} />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
            <Command>
              <CommandInput placeholder={`Search ${label.toLowerCase().replace(" *", "")}…`} />
              <CommandList>
                <CommandEmpty>No results.</CommandEmpty>
                <CommandGroup>
                  {items.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={item.name}
                      onSelect={() => {
                        onChange(item);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          value?.id === item.id ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {item.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

/* ── Checkout Page ────────────────────────────────────── */

// /cro2 and /cro3 only: one-time checkout offer (see buildCro2Offer).
// 1-bottle Him/Her orders add the other bottle for CRO2_OFFER_PRICE.
const CRO2_OFFER_PRICE = 599;
const CRO2_OFFER_IMG = {
  her: "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/27.webp",
  him: "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/26.webp",
};
// Couple sets on /cro2 and /cro3 (same prices as the product page).
const CRO2_COUPLE_SETS = {
  1: { price: 1598, original: 3596, label: "1 Bottle Men + 1 Bottle Women" },
  2: { price: 2796, original: 7196, label: "2 Bottles Men + 2 Bottles Women" },
} as const;

type CartLine = ReturnType<typeof useCart>[number];

// Jars shown as the /cro2 summary thumbnail: one per bottle (couple sets show Him + Her pairs).
function cro2Jars(item: CartLine): ("him" | "her")[] {
  const n = Math.max(1, Math.min(item.bundleSize || 1, 3));
  if (item.variant === "couple") return n > 1 ? ["him", "him", "her", "her"] : ["him", "her"];
  return Array.from({ length: n }, () => (item.variant === "her" ? "her" : "him"));
}

// The checkout offer mirrors the product-page pop-up:
//   1 bottle Him/Her  -> + 1 of the other  (₱599)   = Couple 1 Set
//   2 bottles Him/Her -> + 2 of the other  (₱1,198) = Couple 2 Sets
//   Couple 1 Set      -> + 1 more set      (₱1,198) = Couple 2 Sets
function buildCro2Offer(base: CartLine) {
  const toCouple = (sets: 1 | 2, unitPrice: number) => ({
    ...base,
    id: `couple-${sets}`,
    variant: "couple" as const,
    bundleId: sets,
    bundleSize: sets,
    isBundle: sets > 1,
    name: "Desire <em>for Couple</em>",
    meta: `${sets} ${sets === 1 ? "Set" : "Sets"} (1 Men + 1 Women${sets > 1 ? " each" : ""}) · ${sets * 30}-day supply`,
    tag: "For Couple",
    unitPrice,
    basePrice: CRO2_COUPLE_SETS[1].price,
    originalPrice: CRO2_COUPLE_SETS[sets].original,
    image: `/images/cro2/jars/couple-${sets}.webp`,
    bundleLabel: CRO2_COUPLE_SETS[sets].label,
  });
  if ((base.variant === "him" || base.variant === "her") && (base.bundleSize === 1 || base.bundleSize === 2)) {
    const other = base.variant === "him" ? ("her" as const) : ("him" as const);
    const otherName = other === "her" ? "Desire for Her" : "Desire for Him";
    const sets = base.bundleSize as 1 | 2;
    const add = sets === 1 ? CRO2_OFFER_PRICE : CRO2_COUPLE_SETS[2].price - base.unitPrice;
    return {
      kind: other,
      add,
      lead: sets === 1 ? "" : "2 ",
      what: otherName,
      img: CRO2_OFFER_IMG[other],
      regular: sets === 1 ? base.basePrice : 1598,
      blurb: `${other === "her" ? "Her" : "His"} own formula, so you can take the ${sets * 30}-day challenge together.`,
      item: toCouple(sets, base.unitPrice + add),
    };
  }
  if (base.variant === "couple" && base.bundleSize === 1) {
    const add = CRO2_COUPLE_SETS[2].price - base.unitPrice;
    return {
      kind: "couple" as const,
      add,
      lead: "one more ",
      what: "Couple Set",
      img: "/images/cro2/jars/couple-1.webp",
      regular: CRO2_COUPLE_SETS[1].price,
      blurb: "1 more Him + 1 more Her: 60 days for both of you, and all 6 free e-books.",
      item: toCouple(2, base.unitPrice + add),
    };
  }
  return null;
}

function CheckoutPage() {
  const cartItems = useCart();
  const navigate = useNavigate();
  const { restore, from } = Route.useSearch();
  const isCro2 = from === "cro2" || from === "cro3" || from === "shop";
  const shopPath = from === "cro3" ? "/cro3" : from === "shop" ? "/products/desire-for-men" : "/cro2";
  const [offerOn, setOfferOn] = useState(false);
  const offerBase = cartItems.length === 1 ? cartItems[0] : null;
  const offer = isCro2 && offerBase && offerBase.qty === 1 ? buildCro2Offer(offerBase) : null;
  const items = offer && offerOn ? [offer.item] : cartItems;

  // Restore a cart from an abandoned-cart email link
  // (?restore=1%20M:1,2%20WM:2). Rebuild it, replace the current cart, then
  // strip the param. Unknown/out-of-stock SKUs are skipped — never an error.
  useEffect(() => {
    if (!restore) return;
    const restored = parseRestoreParam(restore);
    if (restored.length > 0) {
      setCart(restored);
    }
    navigate({ to: "/checkout", replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restore]);

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const discount = items.reduce(
    (s, i) => s + Math.max(0, i.originalPrice - i.unitPrice) * i.qty,
    0,
  );
  const total = subtotal;
  const fmt = (n: number) => n.toLocaleString("en-PH");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [saveInfo, setSaveInfo] = useState(isCro2);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "qr">("cod");
  const [submitting, setSubmitting] = useState(false);

  /* ── Pancake geo state ── */
  const [provinces, setProvinces] = useState<GeoItem[]>([]);
  const [cities, setCities] = useState<GeoItem[]>([]);
  const [barangays, setBarangays] = useState<GeoItem[]>([]);

  const [province, setProvince] = useState<GeoItem | null>(null);
  const [city, setCity] = useState<GeoItem | null>(null);
  const [barangay, setBarangay] = useState<GeoItem | null>(null);

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingBarangays, setLoadingBarangays] = useState(false);

  const [errorProvinces, setErrorProvinces] = useState(false);
  const [errorCities, setErrorCities] = useState(false);
  const [errorBarangays, setErrorBarangays] = useState(false);

  /* cache refs */
  const citiesCache = useRef<Record<string, GeoItem[]>>({});
  const barangaysCache = useRef<Record<string, GeoItem[]>>({});

  /* Load variations + provinces on mount */
  const loadProvinces = useCallback(async () => {
    setLoadingProvinces(true);
    setErrorProvinces(false);
    try {
      const list = await fetchPancakeProvinces();
      setProvinces(list);
    } catch {
      setErrorProvinces(true);
      toast.error("Unable to load locations. Please check your connection.");
    } finally {
      setLoadingProvinces(false);
    }
  }, []);

  useEffect(() => {
    fetchVariations().catch((err) =>
      console.error("Failed to preload Pancake variations:", err),
    );
    loadProvinces();
  }, [loadProvinces]);

  /* Load cities when province changes */
  const loadCities = useCallback(async (prov: GeoItem) => {
    if (citiesCache.current[prov.id]) {
      setCities(citiesCache.current[prov.id]);
      return;
    }
    setLoadingCities(true);
    setErrorCities(false);
    try {
      const list = await fetchDistricts(prov.id);
      citiesCache.current[prov.id] = list;
      setCities(list);
    } catch {
      setErrorCities(true);
      toast.error("Unable to load cities. Please check your connection.");
    } finally {
      setLoadingCities(false);
    }
  }, []);

  /* Load barangays when city changes */
  const loadBarangays = useCallback(async (c: GeoItem) => {
    if (barangaysCache.current[c.id]) {
      setBarangays(barangaysCache.current[c.id]);
      return;
    }
    setLoadingBarangays(true);
    setErrorBarangays(false);
    try {
      const list = await fetchCommunes(c.id);
      barangaysCache.current[c.id] = list;
      setBarangays(list);
    } catch {
      setErrorBarangays(true);
      toast.error("Unable to load barangays. Please check your connection.");
    } finally {
      setLoadingBarangays(false);
    }
  }, []);

  const handleProvinceChange = (p: GeoItem) => {
    setProvince(p);
    setCity(null);
    setBarangay(null);
    setCities([]);
    setBarangays([]);
    loadCities(p);
  };

  const handleCityChange = (c: GeoItem) => {
    setCity(c);
    setBarangay(null);
    setBarangays([]);
    loadBarangays(c);
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  // Remember a valid email so the global cart tracker (in cartStore) can
  // attribute every later cart change to this shopper.
  const rememberEmail = () => {
    if (emailValid) setLeadEmail(email.trim());
  };

  const canPlaceOrder =
    items.length > 0 &&
    fullName.trim() !== "" &&
    phone.trim() !== "" &&
    // On the /cro2 checkout the email is optional (an entered one must still be valid).
    (emailValid || (isCro2 && email.trim() === "")) &&
    address.trim() !== "" &&
    province !== null &&
    city !== null &&
    barangay !== null;

  // Short order label on the /cro2 Place Order button, e.g. "3 Bottles" or "Couple 2 Sets".
  const placeLabel = items.length === 1
    ? items[0].variant === "couple"
      ? `Couple ${items[0].bundleSize} ${items[0].bundleSize > 1 ? "Sets" : "Set"}`
      : `${items[0].bundleSize} ${items[0].bundleSize > 1 ? "Bottles" : "Bottle"}`
    : "";

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canPlaceOrder || submitting) {
      // The /cro2 button stays clickable while the form is incomplete, so say what is missing.
      if (isCro2 && !submitting) toast.error("Please fill in your name, mobile number and delivery address first.");
      return;
    }

    /* ── Validate phone ── */
    let cleanPhone = phone.trim().replace(/[\s\-()]/g, "");
    // The /cro2 checkout shows a +63 prefix, so "9XXXXXXXXX" (or "+639…") is turned into "09XXXXXXXXX".
    if (isCro2) {
      cleanPhone = cleanPhone.replace(/^\+/, "");
      if (/^63\d{10}$/.test(cleanPhone)) cleanPhone = "0" + cleanPhone.slice(2);
      else if (/^9\d{9}$/.test(cleanPhone)) cleanPhone = "0" + cleanPhone;
    }
    if (!/^\d{10,11}$/.test(cleanPhone)) {
      toast.error("Phone number must be 10-11 digits.");
      return;
    }

    setSubmitting(true);
    try {
      /* ── Resolve Pancake variation for each cart line ── */
      // We submit one Pancake order per cart line (or aggregate if single-variant)
      // For simplicity, submit the first item as the primary order line
      // and note remaining items
      const firstItem = items[0];
      const skuEntry = resolveSkuEntry(firstItem.variant, firstItem.bundleSize);
      if (!skuEntry) {
        toast.error("Product variant not found. Please refresh and try again.");
        setSubmitting(false);
        return;
      }

      const variationId = variationCache.get(skuEntry.sku);
      if (!variationId) {
        toast.error("Product variant not found. Please refresh and try again.");
        setSubmitting(false);
        return;
      }

      /* ── Submit to Pancake POS ── */
      const bundleLabel = firstItem.variant === "couple"
        ? `${firstItem.bundleSize}M + ${firstItem.bundleSize}W`
        : `${firstItem.bundleSize} Bottle${firstItem.bundleSize > 1 ? "s" : ""}`;

      let pancakeOrderId: string | number | null = null;
      let pancakeError: unknown = null;
      try {
        const pancakeRes = await submitOrder({
          fullName: fullName.trim(),
          phone: cleanPhone,
          streetAddress: address.trim(),
          provinceId: province!.id,
          provinceName: province!.name,
          districtId: city!.id,
          districtName: city!.name,
          communeId: barangay!.id,
          communeName: barangay!.name,
          landmark: landmark.trim(),
          paymentMethod: paymentMethod === "cod" ? "cod" : "transfer",
          price: total,
          productId: skuEntry.productId,
          variationId,
          bundleLabel,
          websiteOrderId: String(Date.now()),
        });
        // The proxy passes Pancake's response through as-is, so accept either
        // a top-level id or one nested under `data`.
        pancakeOrderId = pancakeRes?.data?.id ?? pancakeRes?.id ?? null;
      } catch (err) {
        // Hold the error: capture the email first (below), then rethrow so the
        // existing failure handling still runs. We never want to lose the email.
        pancakeError = err;
      }

      /* ── Capture email into the Email Router (fire-and-forget) ──
         Public endpoint; must never block or break checkout. order_id is
         omitted if Pancake returned none, so the email is never lost. */
      if (emailValid) {
        fetch(
          "https://rrrtmwybwqquyyfxmcex.supabase.co/functions/v1/subscribe?brand=desire-philippines",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: email.trim(),
              name: fullName.trim(),
              phone: cleanPhone,
              ...(pancakeOrderId != null
                ? { order_id: String(pancakeOrderId) }
                : {}),
              amount: total,
            }),
          },
        ).catch(() => {});
      }

      if (pancakeError) throw pancakeError;

      /* ── Also save to Supabase for internal tracking ── */
      const orderId = crypto.randomUUID();
      const { error } = await supabase.from("orders").insert({
        id: orderId,
        name: fullName.trim(),
        email: email.trim(),
        phone: cleanPhone,
        street_address: address.trim(),
        province_code: province!.id,
        province_name: province!.name,
        city_code: city!.id,
        city_name: city!.name,
        barangay_code: barangay!.id,
        barangay_name: barangay!.name,
        landmark: landmark.trim() || null,
        variant: items.map((i) => `${i.name.replace(/<[^>]+>/g, "")} x${i.qty}`).join(", "),
        quantity: totalQty,
        total_amount: total,
        status: "pending",
      });

      if (error) {
        console.warn("Supabase order save failed (non-blocking):", error);
      }

      // Save to sessionStorage for the thank-you page
      const order = {
        orderId,
        shortId: Math.floor(1000 + Math.random() * 9000).toString(),
        createdAt: new Date().toISOString(),
        customer: {
          name: fullName,
          phone,
          address,
          landmark,
          province: province!.name,
          city: city!.name,
          barangay: barangay!.name,
          country: "Philippines",
        },
        items,
        subtotal,
        discount,
        shipping: 0,
        coupon: 0,
        total,
        paymentMethod,
      };
      try {
        sessionStorage.setItem(`desire_order_${orderId}`, JSON.stringify(order));
        sessionStorage.setItem("desire_order_last", JSON.stringify(order));
      } catch (storageError) {
        console.warn("Unable to save order summary locally:", storageError);
      }

      // Lead journey is done — forget the email first so clearing the cart
      // below doesn't fire a stray empty-cart capture after the conversion.
      clearLeadEmail();
      clearCart();
      navigate({ to: "/complete", search: { order_id: orderId } });
    } catch (err: unknown) {
      console.error("Order submission failed:", err);
      const message = err instanceof Error ? err.message : "Failed to place order. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (isCro2) {
    const original = items.reduce((s, i) => s + i.originalPrice * i.qty, 0);
    return (
      <main className="co2-page">
        <header className="co2-top">
          <Link to={shopPath} className="co2-back"><ChevronLeft size={16} aria-hidden /> Back</Link>
          <Link to="/" className="co2-logo" aria-label="DESIRE, home">
            <img src="https://desirephilippines.b-cdn.net/logo/black%20logo.webp" alt="DESIRE" width={130} height={30} />
          </Link>
          <span className="co2-secure"><Lock size={14} aria-hidden /> Secure</span>
        </header>

        <div className="co2-grid">
          <form className="co2-form" onSubmit={handlePlaceOrder}>
            <section className="co2-card">
              <h2 className="co2-card-title"><span className="co2-step" aria-hidden>1</span>Where should we deliver?</h2>

              <div className="co2-field">
                <label htmlFor="co2-name">Full name</label>
                <input id="co2-name" className="co2-input" value={fullName} onChange={(e) => setFullName(e.target.value)}
                  placeholder="Juan Dela Cruz" autoComplete="name" required />
              </div>

              <div className="co2-field">
                <label htmlFor="co2-phone">Mobile number</label>
                <div className="co2-phone">
                  <span aria-hidden>+63</span>
                  <input id="co2-phone" className="co2-input" type="tel" inputMode="numeric" autoComplete="tel-national"
                    value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9XX XXX XXXX" required
                    aria-describedby="co2-phone-hint" />
                </div>
                <p id="co2-phone-hint" className="co2-hint">The rider will call this number. We'll text you to confirm.</p>
              </div>

              <div className="co2-field">
                <label htmlFor="co2-address">House no., street, subdivision</label>
                <input id="co2-address" className="co2-input" value={address} onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 12 Mabini St., Villa Rosa Subd." autoComplete="street-address" required />
              </div>

              <div className="co2-field co2-loc">
                <LocationCombobox label="Province" items={provinces} value={province} onChange={handleProvinceChange}
                  loading={loadingProvinces} error={errorProvinces} onRetry={loadProvinces} placeholder="Select province" />
              </div>
              <div className="co2-row co2-loc">
                <LocationCombobox label="City / Municipality" items={cities} value={city} onChange={handleCityChange}
                  disabled={!province} loading={loadingCities} error={errorCities}
                  onRetry={() => province && loadCities(province)} placeholder="Select city" />
                <LocationCombobox label="Barangay" items={barangays} value={barangay} onChange={(b) => setBarangay(b)}
                  disabled={!city} loading={loadingBarangays} error={errorBarangays}
                  onRetry={() => city && loadBarangays(city)} placeholder="Select barangay" />
              </div>

              <div className="co2-field">
                <label htmlFor="co2-landmark">Landmark <span>(optional, helps the rider)</span></label>
                <input id="co2-landmark" className="co2-input" value={landmark} onChange={(e) => setLandmark(e.target.value)}
                  placeholder="Near the school, beside the sari-sari store" />
              </div>

              <div className="co2-field">
                <label htmlFor="co2-email">Email <span>(optional, for order updates)</span></label>
                <input id="co2-email" className="co2-input" type="email" inputMode="email" autoComplete="email"
                  value={email} onChange={(e) => setEmail(e.target.value)} onBlur={rememberEmail} placeholder="juan@email.com" />
              </div>

              <label className="co2-save">
                <input type="checkbox" checked={saveInfo} onChange={(e) => setSaveInfo(e.target.checked)} />
                <span>Save my details for next time</span>
              </label>
            </section>

            <section className="co2-card">
              <h2 className="co2-card-title"><span className="co2-step" aria-hidden>2</span>Payment</h2>
              <div className="co2-pay" role="radiogroup" aria-label="Payment method">
                <span className="co2-pay-radio" aria-hidden />
                <div>
                  <p className="co2-pay-name">Cash on Delivery</p>
                  <p className="co2-pay-meta">Pay the rider when your parcel arrives. Nothing to pay now.</p>
                </div>
              </div>

              {offer && (
                <div className={`co2-offer${offerOn ? " is-on" : ""}`}>
                  <span className="co2-offer-tag">One-time offer</span>
                  <label className="co2-offer-check">
                    <input type="checkbox" checked={offerOn} onChange={(e) => setOfferOn(e.target.checked)} />
                    <span>Yes! Add {offer.lead}<em>{offer.what}</em> for just ₱{fmt(offer.add)}</span>
                  </label>
                  <div className="co2-offer-body">
                    {offer.kind === "couple" ? (
                      <span className="co2-offer-jars" aria-hidden>
                        <img src={CRO2_OFFER_IMG.him} alt="" width={60} height={60} />
                        <img src={CRO2_OFFER_IMG.her} alt="" width={60} height={60} />
                      </span>
                    ) : (
                      <img src={offer.img} alt="" width={72} height={72} loading="lazy" />
                    )}
                    <p>
                      {offer.blurb} Regular <s>₱{fmt(offer.regular)}</s>. Ships in the same parcel, no extra shipping. Only on this page.
                    </p>
                  </div>
                </div>
              )}

              <button type="submit" className={`co2-place${canPlaceOrder ? "" : " is-incomplete"}`} disabled={submitting} aria-disabled={!canPlaceOrder || submitting}>
                <span className="co2-place-main">{submitting ? "Placing order…" : "Place Order · Pay on Delivery"}</span>
                <span className="co2-place-sub">{placeLabel ? `${placeLabel} · ` : ""}₱{fmt(total)}</span>
              </button>

              <ul className="co2-trust">
                <li><Smartphone size={16} aria-hidden /> We'll text you within 24 hours to confirm your order.</li>
                <li><Truck size={16} aria-hidden /> Delivery: Metro Manila 2–4 days, provincial 4–8 days.</li>
                <li><Package size={16} aria-hidden /> Plain outer box. No product name outside.</li>
              </ul>
              <p className="co2-help">
                Questions before you order? <a href="https://m.me/DesireGummiesPH" target="_blank" rel="noopener noreferrer">Chat with us on Messenger</a>
              </p>
            </section>
          </form>

          <aside className="co2-card co2-summary">
            <h2 className="co2-summary-title">Your order</h2>
            {items.length === 0 && <p className="co2-empty">Your cart is empty. <Link to={shopPath}>Go back to the shop</Link></p>}
            {items.map((item) => (
              <div key={item.id} className="co2-item">
                <div className="co2-item-img is-jars">
                  <span className={`co2-item-jars n-${cro2Jars(item).length}`} aria-hidden>
                    {cro2Jars(item).map((v, i) => (
                      <img key={i} src={CRO2_OFFER_IMG[v]} alt="" width={40} height={40} />
                    ))}
                  </span>
                  <span className="co2-item-qty">{item.qty}</span>
                </div>
                <div className="co2-item-info">
                  <p className="co2-item-name">{item.name.replace(/<[^>]+>/g, "")}</p>
                  <p className="co2-item-meta">{item.meta}</p>
                </div>
                <div className="co2-item-price">
                  <strong>₱{fmt(item.unitPrice * item.qty)}</strong>
                  {item.originalPrice > item.unitPrice && <s>₱{fmt(item.originalPrice * item.qty)}</s>}
                </div>
              </div>
            ))}
            {(() => {
              const free = items.length === 1 ? includedFreebies(items[0].variant, items[0].bundleSize) : [];
              if (free.length === 0) return null;
              return (
                <div className="co2-free">
                  <p className="co2-free-title">Included free with your order</p>
                  {free.filter((x) => x.id === "gift-box").map((x) => (
                    <div key={x.id} className="co2-free-item is-box">
                      <img src={x.img} alt="" width={38} height={34} loading="lazy" decoding="async" />
                      <span className="co2-free-name">{x.title}<small>Packed and ready to give</small></span>
                      <strong>FREE</strong>
                    </div>
                  ))}
                  {(() => {
                    const books = free.filter((x) => x.id !== "gift-box");
                    if (books.length === 0) return null;
                    return (
                      <div className="co2-free-item is-books">
                        <span className="co2-free-covers" aria-hidden>
                          {books.map((b) => <img key={b.id} src={b.img} alt="" width={26} height={36} loading="lazy" decoding="async" />)}
                        </span>
                        <span className="co2-free-name">{books.length} e-books<small>{books.map((b) => b.title).join(", ")}</small></span>
                        <strong>FREE</strong>
                      </div>
                    );
                  })()}
                </div>
              );
            })()}
            <div className="co2-rows">
              <div><span>Subtotal</span><span>₱{fmt(subtotal)}</span></div>
              {original > subtotal && <div className="is-save"><span>You save</span><span>−₱{fmt(original - subtotal)}</span></div>}
              <div className="is-ship"><span>Shipping</span><span>FREE</span></div>
            </div>
            <div className="co2-total">
              <span>Total</span>
              <span><strong>₱{fmt(total)}</strong><small>Pay on delivery</small></span>
            </div>
          </aside>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      {/* Top brand bar */}
      <div className="checkout-top">
        <div className="checkout-brand">
          <Link to="/" className="checkout-logo">
            DESIRE
          </Link>
          <div className="checkout-rating">
            <span className="stars" aria-hidden>
              ★★★★★
            </span>
            <span className="num">16k+</span>
            <span className="label">5-Star Reviews</span>
          </div>
        </div>
        <Link to="/cart" className="checkout-back">
          ← Back to Cart
        </Link>
      </div>

      {/* Main grid */}
      <div className="checkout-grid">
        {/* LEFT: Form */}
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          {/* Section 1 */}
          <section className="form-section">
            <header className="form-section-header">
              <span className="form-section-num" aria-hidden>
                1
              </span>
              <h2 className="form-section-title">
                Delivery <em>Information</em>
              </h2>
              <span className="form-section-meta">Required</span>
            </header>

            <div className="form-row cols-2">
              <div className="form-field">
                <label className="form-label" htmlFor="co-name">
                  Full Name<span className="req">*</span>
                </label>
                <input
                  id="co-name"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Juan Dela Cruz"
                  required
                  aria-required
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="co-phone">
                  Phone Number<span className="req">*</span>
                </label>
                <input
                  id="co-phone"
                  className="form-input"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09XX XXX XXXX"
                  required
                  aria-required
                  aria-describedby="co-phone-hint"
                />
                <p
                  id="co-phone-hint"
                  className="mt-1.5 text-[0.78rem] leading-snug text-muted-foreground"
                >
                  Please double-check your number — we'll use it to reach you about your order.
                </p>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label className="form-label" htmlFor="co-email">
                  Email Address<span className="req">*</span>
                </label>
                <input
                  id="co-email"
                  className="form-input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={rememberEmail}
                  placeholder="juan@email.com"
                  required
                  aria-required
                  aria-describedby="co-email-hint"
                />
                <p
                  id="co-email-hint"
                  className="mt-1.5 text-[0.78rem] leading-snug text-muted-foreground"
                >
                  We'll send your order confirmation and updates here.
                </p>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label className="form-label" htmlFor="co-address">
                  Street Address / House No.<span className="req">*</span>
                </label>
                <input
                  id="co-address"
                  className="form-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House #, Street, Subdivision"
                  required
                  aria-required
                />
              </div>
            </div>

            <div className="form-row cols-3">
              <LocationCombobox
                label="Province"
                items={provinces}
                value={province}
                onChange={handleProvinceChange}
                loading={loadingProvinces}
                error={errorProvinces}
                onRetry={loadProvinces}
                placeholder="Select Province"
              />
              <LocationCombobox
                label="City / Municipality"
                items={cities}
                value={city}
                onChange={handleCityChange}
                disabled={!province}
                loading={loadingCities}
                error={errorCities}
                onRetry={() => province && loadCities(province)}
                placeholder="Select City"
              />
              <LocationCombobox
                label="Barangay"
                items={barangays}
                value={barangay}
                onChange={(b) => setBarangay(b)}
                disabled={!city}
                loading={loadingBarangays}
                error={errorBarangays}
                onRetry={() => city && loadBarangays(city)}
                placeholder="Select Barangay"
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label className="form-label" htmlFor="co-landmark">
                  Landmark
                </label>
                <input
                  id="co-landmark"
                  className="form-input"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="Near school, beside sari-sari store, etc."
                />
              </div>
            </div>

            <label className="form-save">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
              />
              <span>Save this information for next time</span>
            </label>
          </section>

          {/* Section 2 */}
          <section className="form-section">
            <header className="form-section-header">
              <span className="form-section-num" aria-hidden>
                2
              </span>
              <h2 className="form-section-title">
                Payment <em>Method</em>
              </h2>
              <span className="form-section-meta">Secure</span>
            </header>

            <div className="payment-options">
              <label className={`payment-option ${paymentMethod === "cod" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="visually-hidden"
                />
                <span className="payment-radio" aria-hidden />
                <span className="payment-icon" aria-hidden>
                  🚚
                </span>
                <div className="payment-info">
                  <p className="payment-name">
                    Cash on <em>Delivery</em> (COD)
                  </p>
                  <p className="payment-meta">Pay when you receive your order</p>
                </div>
              </label>

              <label className="payment-option is-disabled" aria-disabled="true">
                <input
                  type="radio"
                  name="payment"
                  value="qr"
                  disabled
                  className="visually-hidden"
                />
                <span className="payment-radio" aria-hidden />
                <span className="payment-icon" aria-hidden>
                  📱
                </span>
                <div className="payment-info">
                  <p className="payment-name">
                    Bank <em>Transfer</em> (QR Code)
                  </p>
                  <p className="payment-meta">Currently unavailable — please use COD</p>
                </div>
                <span className="payment-unavailable-badge">Unavailable</span>
              </label>
            </div>

            <p className="payment-secure-note">All transactions are secure and encrypted via SSL</p>

            <button
              type="submit"
              className="place-order-btn"
              disabled={!canPlaceOrder || submitting}
              aria-disabled={!canPlaceOrder || submitting}
              style={
                !canPlaceOrder || submitting ? { opacity: 0.55, cursor: "not-allowed" } : undefined
              }
            >
              <span className="place-order-text">
                {submitting ? "Placing Order…" : `Place Order - ₱${fmt(total)}`}
              </span>
            </button>
          </section>
        </form>

        {/* RIGHT: Summary */}
        <aside className="checkout-summary">
          <div className="summary-title">
            <span>
              Order <em>Summary</em>
            </span>
            <Link to="/cart" className="summary-edit">
              Edit
            </Link>
          </div>

          {items.length === 0 && (
            <p
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 12,
                color: "var(--mute)",
                padding: "1rem 0",
              }}
            >
              Your cart is empty.
            </p>
          )}

          {items.map((item) => (
            <div key={item.id} className="summary-item">
              <div className="summary-item-img">
                <img src={item.image} alt={item.name.replace(/<[^>]+>/g, "")} loading="lazy" decoding="async" />
                <span className="summary-item-qty">{item.qty}</span>
              </div>
              <div>
                <p className="summary-item-name" dangerouslySetInnerHTML={{ __html: item.name }} />
                <p className="summary-item-meta">
                  {item.meta} ·{" "}
                  {item.isBundle
                    ? `₱${fmt(item.unitPrice)} / bundle`
                    : `₱${fmt(item.unitPrice)} each`}
                </p>
              </div>
              <p className="summary-item-price">₱{fmt(item.unitPrice * item.qty)}</p>
            </div>
          ))}

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₱{fmt(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row green">
                <span>Bundle Savings</span>
                <span>− ₱{fmt(discount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>

            {discount > 0 && (
              <div className="summary-savings">
                You're saving <em>₱{fmt(discount)}</em> on this order!
              </div>
            )}

            <div className="summary-total">
              <p className="summary-total-label">Total</p>
              <p className="summary-total-amount">₱{fmt(total)}</p>
            </div>
          </div>

          <div className="summary-trust">
            <div className="summary-trust-item">Discreet, unmarked packaging</div>
            <div className="summary-trust-item">SSL secured payment</div>
            <div className="summary-trust-item">Free &amp; fast shipping</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
