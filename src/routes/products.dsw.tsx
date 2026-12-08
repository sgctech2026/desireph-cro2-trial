import { createFileRoute, redirect } from "@tanstack/react-router";

// Old her product URL (still in ads and links): the shop is one page now, so it opens
// /products/desire-for-men?variant=her, keeping fbclid, utm_* and any other query params.
export const Route = createFileRoute("/products/dsw")({
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/products/desire-for-men",
      search: { ...(search as Record<string, unknown>), variant: "her" },
      replace: true,
    });
  },
  component: () => null,
});
