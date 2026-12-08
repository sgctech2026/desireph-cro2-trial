import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProductDesireMen } from "./products";

type Cro2Variant = "him" | "her" | "couple";
type Cro2Search = { variant?: Exclude<Cro2Variant, "him"> };

// Swapped with the shop: /cro2 now shows the old shop design, and the shop
// (/products/desire-for-men) shows the /cro2 design (ProductCro2).
// All three variants live here: /cro2 (him), /cro2?variant=her, /cro2?variant=couple.
export const Route = createFileRoute("/cro2")({
  validateSearch: (search: Record<string, unknown>): Cro2Search =>
    search.variant === "her" || search.variant === "couple" ? { variant: search.variant } : {},
  head: () => ({
    meta: [
      { title: "Desire for Men, Daily Gummies for Drive, Stamina & Connection" },
      {
        name: "description",
        content:
          "Desire for Men: clinically-backed daily gummies trusted by 3,500+ Filipino couples to feel closer, more passionate, and more connected.",
      },
      { property: "og:title", content: "Desire for Men, Daily Gummies" },
      {
        property: "og:description",
        content: "Backed by research. Validated by real couples. Free, discreet shipping.",
      },
    ],
  }),
  component: Cro2Page,
});

function Cro2Page() {
  const { variant } = Route.useSearch();
  const navigate = useNavigate({ from: "/cro2" });
  return (
    <ProductDesireMen
      initialVariant={variant ?? "him"}
      onVariantChange={(v) =>
        void navigate({ search: v === "him" ? {} : { variant: v }, replace: true, resetScroll: false })
      }
    />
  );
}
