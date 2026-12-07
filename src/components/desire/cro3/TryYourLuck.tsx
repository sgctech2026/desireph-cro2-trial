import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// /cro3 only: full-screen "Try Your Luck" pop-up. Opens ~3s after the page loads,
// once per browser session (add ?luck=1 to the URL to see it again).
// The shopper flips the 4 mystery cards; three of them show the heart gummy, so every
// player matches 3 and wins LUCK_PRIZE. For now the prize is only shown, not applied at checkout.

// Prize shown to every player. Not yet deducted at checkout.
export const LUCK_PRIZE = "₱100 OFF";

const SEEN_KEY = "cro3_luck_seen";
const OPEN_DELAY_MS = 3000;
const HEART = "/images/cro3/gummy-heart.webp";
const BOLT = "/images/cro3/gummy-bolt.webp";
const LOGO = "https://desirephilippines.b-cdn.net/logo/black%20logo.webp";
const JAR_HIM = "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/26.webp";
const JAR_HER = "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/27.webp";

// Face shown on the 1st, 2nd, 3rd and 4th card the shopper flips (whichever card it is).
const FLIP_ORDER = ["heart", "bolt", "heart", "heart"] as const;
type Face = (typeof FLIP_ORDER)[number];

export function TryYourLuck() {
  const [open, setOpen] = useState(false);
  const [faces, setFaces] = useState<(Face | null)[]>([null, null, null, null]);
  const [won, setWon] = useState(false);
  const flips = useRef(0);

  useEffect(() => {
    const force = new URLSearchParams(window.location.search).get("luck") === "1";
    try {
      if (!force && sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage blocked: still show it */
    }
    const t = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const flip = (i: number) => {
    if (faces[i] || won) return;
    const face = FLIP_ORDER[flips.current] ?? "heart";
    flips.current += 1;
    const next = faces.map((f, j) => (j === i ? face : f));
    setFaces(next);
    if (next.filter((f) => f === "heart").length >= 3) {
      window.setTimeout(() => setWon(true), 900);
    }
  };

  const close = () => setOpen(false);

  return (
    <div className="cro3-luck" role="dialog" aria-modal="true" aria-labelledby="cro3-luck-title">
      <button type="button" className="cro3-luck-close" aria-label="Close" onClick={close}>
        <X aria-hidden />
      </button>

      <img className="cro3-luck-jar is-him" src={JAR_HIM} alt="" aria-hidden />
      <img className="cro3-luck-jar is-her" src={JAR_HER} alt="" aria-hidden />
      <img className="cro3-luck-float f1" src={HEART} alt="" aria-hidden />
      <img className="cro3-luck-float f2" src={BOLT} alt="" aria-hidden />
      <img className="cro3-luck-float f3" src={BOLT} alt="" aria-hidden />
      <img className="cro3-luck-float f4" src={HEART} alt="" aria-hidden />

      <div className="cro3-luck-card">
        <img className="cro3-luck-logo" src={LOGO} alt="DESIRE" width={180} height={36} />
        <p className="cro3-luck-sub">For men &amp; women</p>

        {!won ? (
          <>
            <h2 id="cro3-luck-title" className="cro3-luck-title">
              Try your <span>Luck</span>
            </h2>
            <p className="cro3-luck-lead">
              <strong>Match 3 cards</strong> to see what you win!
            </p>
          </>
        ) : (
          <div className="cro3-luck-win" aria-live="polite">
            <p className="cro3-luck-win-kicker">You matched 3 hearts!</p>
            <h2 id="cro3-luck-title" className="cro3-luck-win-prize">
              You won <span>{LUCK_PRIZE}</span>
            </h2>
          </div>
        )}

        <div className="cro3-luck-cards">
          {faces.map((face, i) => (
            <button
              key={i}
              type="button"
              className={`cro3-luck-tile${face ? " is-flipped" : ""}${won && face === "heart" ? " is-match" : ""}`}
              onClick={() => flip(i)}
              aria-label={face ? (face === "heart" ? "Heart" : "Lightning bolt") : `Flip card ${i + 1}`}
              disabled={!!face || won}
            >
              <span className="cro3-luck-tile-inner">
                <span className="cro3-luck-tile-back" aria-hidden>?</span>
                <span className="cro3-luck-tile-front" aria-hidden>
                  {face && <img src={face === "heart" ? HEART : BOLT} alt="" />}
                </span>
              </span>
            </button>
          ))}
        </div>

        {won ? (
          <button type="button" className="cro3-luck-cta" onClick={close}>
            Continue shopping
          </button>
        ) : (
          <button type="button" className="cro3-luck-no" onClick={close}>
            No, thanks
          </button>
        )}
      </div>
    </div>
  );
}
