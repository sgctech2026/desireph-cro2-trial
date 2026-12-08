import { createFileRoute } from "@tanstack/react-router";
import { ProductDesireMen } from "./products";

type ShopOldSearch = { variant?: "her" | "couple" };

// Archived copy of the old shop page (before the shop switched to the /cro2 design).
// Not linked anywhere; /shop-old (him), /shop-old?variant=her, /shop-old?variant=couple.
export const Route = createFileRoute("/shop-old")({
  validateSearch: (search: Record<string, unknown>): ShopOldSearch =>
    search.variant === "her" || search.variant === "couple" ? { variant: search.variant } : {},
  head: () => ({
    meta: [
      { title: "Desire, old shop page (archive)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ShopOldPage,
});

function ShopOldPage() {
  const { variant } = Route.useSearch();
  const v = variant ?? "him";
  return <ProductDesireMen key={v} initialVariant={v} variantPath="/shop-old" />;
}
