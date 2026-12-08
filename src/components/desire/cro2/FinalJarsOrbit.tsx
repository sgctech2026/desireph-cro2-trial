import { useEffect, useRef } from "react";

// /cro2 + /cro3 final CTA: the Him and Her jars turn around each other like a carousel.
// Both jars ride one ellipse on opposite sides, so the front jar swings out and around the back
// while the other swings around the front. They never meet in the middle: the front/back swap happens
// at the far left and right of the ellipse, where the jars are furthest apart.
// Rest spots are the jars' own CSS positions (Him front-left, Her back-right), so every breakpoint keeps its layout.

const HOLD_MS = 2200;
const MOVE_MS = 1900;
const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

export function FinalJarsOrbit({ him, her }: { him: string; her: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const himRef = useRef<HTMLImageElement>(null);
  const herRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = boxRef.current, h = himRef.current, r = herRef.current;
    if (!box || !h || !r) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Rest geometry, read from layout (offset* ignore transforms).
    let g = { hx: 0, rx: 0, hw: 0, rw: 0, lift: 0 };
    const measure = () => {
      g = {
        hx: h.offsetLeft + h.offsetWidth / 2,
        rx: r.offsetLeft + r.offsetWidth / 2,
        hw: h.offsetWidth,
        rw: r.offsetWidth,
        lift: h.offsetTop + h.offsetHeight - (r.offsetTop + r.offsetHeight),
      };
    };
    measure();

    const place = (el: HTMLImageElement, isHim: boolean, theta: number, a: number, cx: number, dRest: number) => {
      const d = Math.sin(theta); // depth: +front, -back
      const x = cx + a * Math.cos(theta);
      const up = g.lift * (0.5 - (0.5 * d) / dRest); // 0 at the front spot, lift at the back spot
      const s = 0.965 + (0.035 * d) / dRest; // 1 at the front spot, 0.93 at the back spot
      const baseX = isHim ? g.hx : g.rx;
      const baseUp = isHim ? 0 : g.lift;
      const sizeFix = g.hw / (isHim ? g.hw : g.rw); // both jars drawn at Him's size, then scaled by depth
      el.style.transform = `translate(${(x - baseX).toFixed(2)}px, ${(-(up - baseUp)).toFixed(2)}px) scale(${(s * sizeFix).toFixed(4)})`;
      el.style.zIndex = d >= 0 ? "2" : "1";
      // The jar going round the back dims a little, which sells the depth.
      el.style.filter = `drop-shadow(0 24px 30px rgba(0,0,0,0.55)) brightness(${(0.8 + 0.2 * Math.min(1, (d + 1) / (1 + dRest))).toFixed(3)})`;
    };

    let raf = 0;
    let visible = true;
    let start = performance.now();
    let pausedAt = 0;

    const frame = (now: number) => {
      const half = (g.rx - g.hx) / 2;
      const cx = (g.hx + g.rx) / 2;
      // Radius wide enough that the jars are clear of each other when they swap front/back.
      const a = Math.max(half / Math.SQRT1_2, g.hw * 0.52, half + 1);
      const thetaFront = Math.PI - Math.acos(Math.min(1, half / a));
      const dRest = Math.sin(thetaFront);

      const cycle = HOLD_MS + MOVE_MS;
      const t = now - start;
      const n = Math.floor(t / cycle);
      const inCycle = t - n * cycle;
      const p = n + (inCycle < HOLD_MS ? 0 : ease((inCycle - HOLD_MS) / MOVE_MS));
      const turn = p * Math.PI;

      place(h, true, thetaFront + turn, a, cx, dRest);
      place(r, false, thetaFront + Math.PI + turn, a, cx, dRest);
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) {
        start += performance.now() - pausedAt;
        raf = requestAnimationFrame(frame);
      } else if (!visible && was) {
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
    });
    io.observe(box);

    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    box.classList.add("is-orbit");
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      box.classList.remove("is-orbit");
      for (const el of [h, r]) { el.style.transform = ""; el.style.zIndex = ""; el.style.filter = ""; }
    };
  }, []);

  return (
    <div className="cro2-final-jars" aria-hidden ref={boxRef}>
      <img ref={herRef} className="is-her" src={her} alt="" loading="lazy" decoding="async" />
      <img ref={himRef} className="is-him" src={him} alt="" loading="lazy" decoding="async" />
    </div>
  );
}
