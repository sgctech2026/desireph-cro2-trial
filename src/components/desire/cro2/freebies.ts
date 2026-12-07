// Free items that come with /cro2 orders: e-books (unlocked by bundle size) and the gift box.
// Shared by the /cro2 page and the /cro2 checkout summary.
export const FREEBIES = [
  { id: "ebook-1", title: "Stay in Love Forever", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/Stay%20in%20Love%20Forever%20-%20Desire%20Ebook%204%20(1).webp", unlockHim: 2, unlockCouple: 1 },
  { id: "ebook-2", title: "The Art of Foreplay", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/The%20Art%20of%20Foreplay%20-%20Desire%20Ebook%203%20(1).webp", unlockHim: 2, unlockCouple: 1 },
  { id: "ebook-3", title: "The Relationship Recharge", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/ChatGPT%20Image%20May%2013%2C%202026%2C%2003_47_13%20PM%20(1).webp", unlockHim: 2, unlockCouple: 1 },
  { id: "ebook-4", title: "The Male Performance Blueprint", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/The%20Male%20Performance%20Blueprint%20-%20Desire%20Ebook%202%20(1).webp", unlockHim: 3, unlockCouple: 2 },
  { id: "ebook-5", title: "The Secret Pleasure Guide for Men", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/The%20Secret%20Pleasure%20Guide%20for%20Men%20-%20Desire%20Ebook%201%20(1).webp", unlockHim: 3, unlockCouple: 2 },
  { id: "ebook-6", title: "The Art of Seduction for Couples", kind: "E-Book", img: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/E-books/ChatGPT%20Image%20May%2013%2C%202026%2C%2003_46_54%20PM%20(1).webp", unlockHim: 3, unlockCouple: 2 },
] as const;
export const FREEBIES_TOTAL_WORTH = 2500;
// DESIRE gift box (cut-out). Comes with 2+ bottles and with every Couple set.
export const GIFT_BOX_IMG = "/images/cro2/gift-box.webp";
export const hasGiftBox = (variant: string, bundleId: number) => variant === "couple" || bundleId >= 2;

/** E-books and gift box included with an order line (variant + bundle size). */
export function includedFreebies(variant: string, bundleSize: number) {
  const key = variant === "couple" ? "unlockCouple" : "unlockHim";
  const books = FREEBIES.filter((fb) => bundleSize >= fb[key]).map((fb) => ({ id: fb.id, title: fb.title, kind: fb.kind as string, img: fb.img as string }));
  return hasGiftBox(variant, bundleSize)
    ? [{ id: "gift-box", title: "DESIRE gift box", kind: "Gift box", img: GIFT_BOX_IMG }, ...books]
    : books;
}
