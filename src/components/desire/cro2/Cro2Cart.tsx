import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Milk, Minus, Plus, ShoppingCart, Tag, Trash2 } from "lucide-react";
import { ProductNav } from "@/components/desire/ProductNav";
import { Footer } from "@/components/desire/Footer";
import { useCart, removeItem, updateQty, dissolveBundle, type CartItem, type CartVariant } from "@/lib/cartStore";

// Cart page layout used only when the shopper comes from /cro2 (/cart?from=cro2).
// The regular /cart page is unchanged.

const VARIANT_IMAGE: Record<CartVariant, string> = {
  him: "/images/cro2/jars/him-1.webp",
  her: "/images/cro2/jars/her-1.webp",
  couple: "/images/cro2/jars/couple-1.webp",
};
const fallbackImage = (variant: CartVariant) => VARIANT_IMAGE[variant] ?? VARIANT_IMAGE.him;
const resolveCartImage = (item: CartItem) => {
  const src = item.image?.trim();
  if (!src || src.includes("qmfzkvfxjheyhrweyshl.supabase.co")) return fallbackImage(item.variant);
  return src;
};

const fmt = (n: number) => n.toLocaleString("en-PH");

export function Cro2Cart({ from = "cro2" }: { from?: "cro2" | "cro3" | "shop" } = {}) {
  // from=shop: the shop (/products/desire-for-men) now uses the /cro2 design and this cart.
  const shopPath = from === "cro3" ? "/cro3" : from === "shop" ? "/products/desire-for-men" : "/cro2";
  const navigate = useNavigate();
  const items = useCart();
  const [pendingChange, setPendingChange] = useState<{ item: CartItem; delta: number } | null>(null);

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const regular = items.reduce((s, i) => s + Math.max(i.originalPrice, i.unitPrice) * i.qty, 0);
  const savings = regular - subtotal;
  const totalBottles = items.reduce((s, i) => s + i.bundleSize * i.qty, 0);
  const empty = items.length === 0;

  // Bundles keep their price only as a bundle: changing the quantity asks first (same rule as the regular cart).
  const handleStep = (item: CartItem, delta: number) => {
    if (item.isBundle) {
      setPendingChange({ item, delta });
      return;
    }
    updateQty(item.id, item.qty + delta);
  };
  const confirmDissolve = () => {
    if (!pendingChange) return;
    dissolveBundle(pendingChange.item.id, pendingChange.delta);
    setPendingChange(null);
  };

  return (
    <>
      <ProductNav cartFrom={from} />
      <main className="cart-page cro2-cart">
        <div className="cro2-cart-head">
          <p className="cro2-cart-eyebrow">Your order</p>
          <h1 className="cro2-cart-title">
            Shopping <em>Cart</em>
          </h1>
        </div>

        <section className="cro2-cart-card" aria-label="Your items">
          <header className="cro2-cart-card-head">
            <span className="cro2-cart-card-icon"><ShoppingCart size={22} aria-hidden /></span>
            <h2 className="cro2-cart-card-title">
              Your Items <span>({items.length})</span>
            </h2>
            <span className="cro2-cart-pill">
              <Milk size={16} aria-hidden /> {totalBottles} {totalBottles === 1 ? "Bottle" : "Bottles"}
            </span>
          </header>

          {empty && (
            <div className="cro2-cart-empty">
              <p>Your cart is empty.</p>
              <Link to={shopPath} className="cro2-cart-empty-btn">
                Shop Desire <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          )}

          {items.map((item) => (
            <article key={item.id} className="cro2-cart-item">
              <div className="cro2-cart-item-img">
                <img
                  src={resolveCartImage(item)}
                  alt={item.name.replace(/<[^>]+>/g, "")}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    const fb = fallbackImage(item.variant);
                    if (img.src !== fb) img.src = fb;
                  }}
                />
              </div>
              <div className="cro2-cart-item-info">
                {item.tag && <span className="cro2-cart-item-tag">{item.tag}</span>}
                <h3 className="cro2-cart-item-name" dangerouslySetInnerHTML={{ __html: item.name.replace(/<\/?em>/g, "") }} />
                <span className="cro2-cart-item-meta">
                  <Milk size={15} aria-hidden /> {item.meta}
                </span>
                <div className="cro2-cart-item-actions">
                  <div className="cro2-cart-stepper" role="group" aria-label="Quantity">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={item.qty <= 1 && !item.isBundle}
                      onClick={() => handleStep(item, -1)}
                    >
                      <Minus size={16} strokeWidth={2.75} aria-hidden />
                    </button>
                    <span aria-live="polite">{item.qty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => handleStep(item, 1)}>
                      <Plus size={16} strokeWidth={2.75} aria-hidden />
                    </button>
                  </div>
                  <span className="cro2-cart-divider" aria-hidden />
                  <button type="button" className="cro2-cart-remove" onClick={() => removeItem(item.id)}>
                    <Trash2 size={17} aria-hidden /> Remove
                  </button>
                </div>
              </div>
              <div className="cro2-cart-item-price">
                <strong>₱{fmt(item.unitPrice * item.qty)}</strong>
                <span>₱{fmt(item.unitPrice)} / {item.isBundle ? "bundle" : "each"}</span>
              </div>
            </article>
          ))}

          {!empty && (
            <>
              <dl className="cro2-cart-rows">
                <div><dt>Regular price</dt><dd>₱{fmt(regular)}</dd></div>
                {savings > 0 && (
                  <div className="is-save"><dt>Bundle Savings</dt><dd>− ₱{fmt(savings)}</dd></div>
                )}
                <div><dt>Shipping</dt><dd><span className="cro2-cart-free">FREE</span></dd></div>
              </dl>

              {savings > 0 && (
                <p className="cro2-cart-saving">
                  <Tag size={20} aria-hidden /> <span>You're saving <strong>₱{fmt(savings)}</strong> on this order!</span>
                </p>
              )}

              <div className="cro2-cart-total">
                <span>Total</span>
                <strong>₱{fmt(subtotal)}</strong>
              </div>
            </>
          )}

          <div className="cro2-cart-ctas">
            <Link to={shopPath} className="cro2-cart-back">
              <ArrowLeft size={19} aria-hidden /> Continue Shopping
            </Link>
            <button
              type="button"
              className="cro2-cart-checkout"
              disabled={empty}
              onClick={() => navigate({ to: "/checkout", search: { restore: undefined, from } })}
            >
              Proceed to Checkout <ArrowRight size={20} aria-hidden className="cro2-cart-checkout-arrow" />
            </button>
          </div>
        </section>
      </main>

      {pendingChange && (
        <div
          className="cart-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cro2-cart-modal-title"
          onClick={() => setPendingChange(null)}
        >
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="cro2-cart-modal-title" className="cart-modal-title">
              Leave the <em>{pendingChange.item.variant === "couple" ? "couple bundle?" : "bundle deal?"}</em>
            </h3>
            <p className="cart-modal-body">
              You're currently on the <strong>{pendingChange.item.bundleLabel}</strong> bundle at{" "}
              <strong>₱{fmt(pendingChange.item.unitPrice)}</strong>.{" "}
              {pendingChange.item.variant === "couple" ? (
                <>Changing the quantity will leave the bundle and price each set (1 Men + 1 Women) at{" "}
                <strong>₱{fmt(pendingChange.item.basePrice)}</strong>, removing the bundle discount.</>
              ) : (
                <>Changing the quantity will switch this line to single bottles at{" "}
                <strong>₱{fmt(pendingChange.item.basePrice)}</strong> each and remove the bundle discount.</>
              )}
            </p>
            <div className="cart-modal-actions">
              <button type="button" className="cart-modal-cancel" onClick={() => setPendingChange(null)}>
                Keep bundle
              </button>
              <button type="button" className="cart-modal-confirm" onClick={confirmDissolve}>
                {pendingChange.item.variant === "couple" ? "Continue & leave bundle" : "Continue & switch to single bottles"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
