import { createFileRoute } from "@tanstack/react-router";
import { ProductCro3 } from "@/components/desire/cro3/ProductCro3";

type Cro3Variant = "him" | "her" | "couple";
type Cro3Search = { variant?: Exclude<Cro3Variant, "him"> };

// CRO test copy of /cro2. Edit ProductCro3.tsx freely; /cro2 and the live shop are not affected.
// All three variants: /cro3 (him), /cro3?variant=her, /cro3?variant=couple.
export const Route = createFileRoute("/cro3")({
  validateSearch: (search: Record<string, unknown>): Cro3Search =>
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
  component: Cro3Page,
});

function Cro3Page() {
  const { variant } = Route.useSearch();
  return <ProductCro3 initialVariant={variant ?? "him"} />;
}
