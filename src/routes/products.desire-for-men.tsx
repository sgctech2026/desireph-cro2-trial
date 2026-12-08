import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProductCro2, type ProductVariant } from "@/components/desire/cro2/ProductCro2";

// The shop is one URL for all three products, on the /cro2 design (swapped: /cro2 now shows the old shop design).
// /products/desire-for-men (him), ?variant=her, ?variant=couple.
// Other query params (fbclid, utm_*) are kept as they are.
type ShopSearch = { variant?: "her" | "couple" } & Record<string, unknown>;

const META: Record<ProductVariant, { title: string; description: string; ogTitle: string; ogDescription: string }> = {
  him: {
    title: "Desire for Men, Daily Gummies for Drive, Stamina & Connection",
    description:
      "Desire for Men: clinically-backed daily gummies trusted by 3,500+ Filipino couples to feel closer, more passionate, and more connected.",
    ogTitle: "Desire for Men, Daily Gummies",
    ogDescription: "Backed by research. Validated by real couples. Free, discreet shipping.",
  },
  her: {
    title: "Desire for Women, Daily Gummies for Mood, Energy & Connection",
    description:
      "Desire for Women: clinically-backed daily gummies that help Filipino women feel lighter, more present, and more connected.",
    ogTitle: "Desire for Women, Daily Gummies",
    ogDescription: "Backed by research. Loved by Filipino women. Free, discreet shipping.",
  },
  couple: {
    title: "Desire for Couple, 2-Bottle Bundle (₱1,598)",
    description:
      "Desire for Couple: 1 Bottle Men + 1 Bottle Women for ₱1,598. Daily wellness gummies for Filipino couples.",
    ogTitle: "Desire for Couple Bundle",
    ogDescription: "Couple bundle: ₱1,598. Backed by research. Free, discreet shipping.",
  },
};

export const Route = createFileRoute("/products/desire-for-men")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const { variant, ...rest } = search;
    return variant === "her" || variant === "couple" ? { ...rest, variant } : rest;
  },
  head: ({ match }) => {
    const v = ((match.search as ShopSearch | undefined)?.variant ?? "him") as ProductVariant;
    const m = META[v];
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.ogTitle },
        { property: "og:description", content: m.ogDescription },
      ],
    };
  },
  component: ShopPage,
});

function ShopPage() {
  const { variant } = Route.useSearch();
  const navigate = useNavigate({ from: "/products/desire-for-men" });
  return (
    <ProductCro2
      initialVariant={variant ?? "him"}
      from="shop"
      onVariantChange={(v) =>
        void navigate({
          search: (prev: ShopSearch) => {
            const { variant: _old, ...rest } = prev;
            return v === "him" ? rest : { ...rest, variant: v };
          },
          replace: true,
          resetScroll: false,
        })
      }
    />
  );
}
