import { createFileRoute, redirect } from "@tanstack/react-router";

// Old couple product URL (still in ads and links): the shop is one page now, so it opens
// /products/desire-for-men?variant=couple, keeping fbclid, utm_* and any other query params.
export const Route = createFileRoute("/products/desire-for-couple-2bottles-1-598-00")({
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/products/desire-for-men",
      search: { ...(search as Record<string, unknown>), variant: "couple" },
      replace: true,
    });
  },
  component: () => null,
});
