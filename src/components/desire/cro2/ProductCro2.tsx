import { useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FinalJarsOrbit } from "./FinalJarsOrbit";
import { Brain, Heart, Zap, Activity, Droplet, Flame, Sun, Shield, Award, Package, Lock, TrendingUp, BedDouble, Smile, FlaskConical, Check, FileBadge, Truck, Clock, ArrowRight, Droplets, Sparkles, BatteryLow, Thermometer, Frown, Snail, Hourglass, ArrowDown, Plus, Gift, Wallet, ShieldCheck, ChevronRight, ChevronLeft, ChevronDown, Play, Smartphone, Banknote, CalendarDays, Star, MessageCircle, BatteryMedium, type LucideIcon } from "lucide-react";
import { ProductNav } from "@/components/desire/ProductNav";
import { Footer } from "@/components/desire/Footer";
import { addToCart, setCart } from "@/lib/cartStore";
import { FREEBIES, FREEBIES_TOTAL_WORTH, GIFT_BOX_IMG, hasGiftBox } from "@/components/desire/cro2/freebies";
import { SlideInX } from "@/components/desire/SlideInX";
import pain1 from "@/assets/pain-1.webp";
import pain2 from "@/assets/pain-2.webp";
import pain3 from "@/assets/pain-3.webp";
import pain4 from "@/assets/pain-4.webp";
import pain5 from "@/assets/pain-5.webp";
import pain6 from "@/assets/pain-6.webp";
import story1 from "@/assets/story-1.webp";
import story2 from "@/assets/story-2.webp";
import story3 from "@/assets/story-3.webp";
import video1 from "@/assets/video-1.webp";
import video2 from "@/assets/video-2.webp";
import video3 from "@/assets/video-3.webp";
import desireJars from "@/assets/desire-jars.webp";
const silentStress = "https://desirephilippines.b-cdn.net/Shop%20Page/8th%20-%20THE%20SILENT%20STRUGGLE%20IN%20YOUR%20RELATIONSHIP/silent-stress%20(1).webp";
const silentHormonal = "https://desirephilippines.b-cdn.net/Shop%20Page/8th%20-%20THE%20SILENT%20STRUGGLE%20IN%20YOUR%20RELATIONSHIP/silent-hormonal%20(1).webp";
const silentUnsafe = "https://desirephilippines.b-cdn.net/Shop%20Page/8th%20-%20THE%20SILENT%20STRUGGLE%20IN%20YOUR%20RELATIONSHIP/silent-unsafe%20(1).webp";
const silentSpark = "https://desirephilippines.b-cdn.net/Shop%20Page/8th%20-%20THE%20SILENT%20STRUGGLE%20IN%20YOUR%20RELATIONSHIP/silent-spark%20(1).webp";
import { LabTestedBadge } from "@/components/desire/LabTestedBadge";
import { FloatingFlakes } from "@/components/desire/christmas/FloatingFlakes";

export type ProductVariant = "her" | "him" | "couple";

export const VARIANT_ROUTES: Record<ProductVariant, string> = {
  him: "/products/desire-for-men",
  her: "/products/dsw?fbclid=fbclid",
  couple: "/products/desire-for-couple-2bottles-1-598-00",
};

const PRODUCT_IMAGES_HIM = [
  { label: "Hero Shot", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Him/(NEW)%20MAIN%201%20(1)%20(1).webp" },
  { label: "Hero Shot 2", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Him/(NEW)%20MAIN%202%20(1)%20(1).webp" },
  { label: "Benefits", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Him/(NEW)%20MAIN%203%20(1).webp" },
  { label: "Lifestyle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Him/(NEW)%20MAIN%204%20(1)%20(1).webp" },
  { label: "Gift Box", src: "https://desirephilippines.com/images/desire-box.webp" },
  { label: "Bundle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Him/Man%20Testimonial.webp" },
];
const PRODUCT_IMAGES_HER = [
  { label: "Hero Shot", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Her/(NEW)%20MAIN%201%20(2).webp" },
  { label: "Hero Shot 2", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Her/(NEW)%20MAIN%202%20(2).webp" },
  { label: "Benefits", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Her/Main%205.webp" },
  { label: "Lifestyle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Her/(NEW)%20MAIN%204%20(2).webp" },
  { label: "Gift Box", src: "https://desirephilippines.com/images/desire-box-her.webp" },
  { label: "Bundle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Her/Woman%20Testimonial.webp" },
];
const PRODUCT_IMAGES_COUPLE = [
  { label: "Hero Shot", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Couples/3.webp" },
  { label: "Hero Shot 2", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Couples/Main%205.webp" },
  { label: "Benefits", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Couples/(NEW)%20MAIN%203%20(1).webp" },
  { label: "Lifestyle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Couples/Woman%20Testimonial.webp" },
  { label: "Gift Box", src: "https://desirephilippines.com/images/desire-box.webp" },
  { label: "Bundle", src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Couples/Man%20Testimonial.webp" },
];

const BUNDLES_HIM = [
  { id: 1, name: "1 Bottle", tierLabel: "1 Bottle", tierSub: "30-day supply", original: 1798, price: 899, supply: "30-day supply", perDay: 30, badge: null as string | null, isPopular: false },
  { id: 2, name: "2 Bottles", tierLabel: "2 Bottles", tierSub: "+3 E-Books", original: 2499, price: 1598, supply: "60-day supply", perDay: 27, badge: "Save 12%", isPopular: false },
  { id: 3, name: "3 Bottles", tierLabel: "3 Bottles", tierSub: "+6 Freebies", original: 4599, price: 2097, supply: "90-day supply", perDay: 23, badge: null, isPopular: true },
];

const BUNDLES_COUPLE = [
  { id: 1, name: "1 Bottle Men + 1 Bottle Women", tierLabel: "1 Set", tierSub: "30-day supply", original: 3596, price: 1598, supply: "30-day supply", perDay: 53, badge: null as string | null, isPopular: false },
  { id: 2, name: "2 Bottles Men + 2 Bottles Women", tierLabel: "2 Sets", tierSub: "+6 Freebies", original: 7196, price: 2796, supply: "60-day supply", perDay: 47, badge: "Save 22%", isPopular: true },
];

// Freebies that progressively unlock as the customer upgrades bundles.
// 1 Bottle: all locked. 2 Bottles: first 3 unlocked. 3 Bottles & Couple: all unlocked.


// Cut-out jar images (transparent background), same ones the homepage hero uses.
const BOTTLE_HIM = "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/26.webp";
const BOTTLE_HER = "https://desirephilippines.b-cdn.net/HomePage%20V2/Hero%20Section/27.webp";

const PAIN_POINTS = [
  { title: "Can't Last Long as You Want", img: pain1 },
  { title: "Difficulty in Achieving Climax", img: pain3 },
  { title: "Not in the Mood Lately", img: pain5 },
  { title: "Bedroom Confidence Issue", img: pain6 },
  { title: "Loss of Desires Lately", img: pain2 },
  { title: "Stress and Anxiety", img: pain4 },
];

const STATS = [
  { n: "92%", l: "DAILY ULTIMATE ESSENTIALS, of participants experienced a noticeable boost in their drive and feeling younger than ever" },
  { n: "87%", l: "of participants reported the feeling that their lover physically connected to them" },
  { n: "79%", l: "of participants experienced a deeper, more restful sleep within their lover and feeling younger than ever" },
  { n: "74%", l: "of participants reported having love-making feeling lighter than ever" },
];

type ReviewQuotePart = { text: string; em?: boolean };
const REVIEWS: { rating: string; variant: string; quote: ReviewQuotePart[]; author: string }[] = [
  {
    rating: "4.8",
    variant: "For Him",
    quote: [
      { text: `"Get palaging routine na akong yung intimacy namin. ` },
      { text: `Now it feels like we're dating again.`, em: true },
      { text: `"` },
    ],
    author: "Anton Dela Cruz",
  },
  {
    rating: "4.8",
    variant: "For Her",
    quote: [
      { text: `"Akala ko sa akin na lang pong yung pagka-down. Turns out, I just needed the right support. ` },
      { text: `I feel like myself again.`, em: true },
      { text: ` Mas patient, more present, more connected."` },
    ],
    author: "Karen Reyes",
  },
  {
    rating: "4.8",
    variant: "For Couple",
    quote: [
      { text: `"Hindi sino-naming sa supplements pero ito sobrang sulit. Within 2 weeks, ` },
      { text: `mas confident kami, grabe yung difference sa stamina and mood.`, em: true },
      { text: `"` },
    ],
    author: "Mark Anthony Villanueva",
  },
  {
    rating: "4.8",
    variant: "For Her",
    quote: [
      { text: `"Sobrang yon, stress sa kids, work na energy for my husband. Since I started Desire, ` },
      { text: `I feel lighter and mas may gana na uli.`, em: true },
      { text: ` Ramdam pa lang ang sarap sarap."` },
    ],
    author: "Angela Mae Customer",
  },
  {
    rating: "4.8",
    variant: "For Him",
    quote: [
      { text: `"I love the results. After three weeks, ` },
      { text: `I feel a noticeable difference in my performance and confidence.`, em: true },
      { text: ` My wife is happy too. Solid investment for our marriage."` },
    ],
    author: "Rico Mendoza",
  },
  {
    rating: "4.8",
    variant: "For Him",
    quote: [
      { text: `"Hindi ako believer sa supplements pero ang asawa ko nag-insist. Now I get it, ` },
      { text: `mas malakas energy ko, mas focused sa work, at mas present sa pamilya.`, em: true },
      { text: `"` },
    ],
    author: "Joseph Ramirez",
  },
  {
    rating: "4.8",
    variant: "For Her",
    quote: [
      { text: `"After 40, akala ko tapos na yung passion. Desire proved me wrong. ` },
      { text: `Mas masigla kami ngayon kaysa noong bagong kasal pa lang kami.`, em: true },
      { text: `"` },
    ],
    author: "Liza Fernandez",
  },
  {
    rating: "4.8",
    variant: "For Couple",
    quote: [
      { text: `"Three months in and I can confidently say na worth every peso. ` },
      { text: `Stamina, mood, confidence, lahat improved.`, em: true },
      { text: ` Salamat Desire!"` },
    ],
    author: "Paolo Santiago",
  },
];

// 12.12 Christmas Sale ends at the end of 12 December, Philippine time.
const SALE_ENDS_AT = new Date("2026-12-12T23:59:59+08:00").getTime();

// Live time left until SALE_ENDS_AT. Time is only read after mount, so the server HTML and the
// first client render match (no hydration mismatch); until then `countdown` is "".
function useSaleCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = now === null ? null : Math.max(0, SALE_ENDS_AT - now);
  let countdown = "";
  if (left !== null && left > 0) {
    const d = Math.floor(left / 86_400_000);
    const h = Math.floor((left % 86_400_000) / 3_600_000);
    const m = Math.floor((left % 3_600_000) / 60_000);
    const s = Math.floor((left % 60_000) / 1000);
    countdown = `${d}d ${h}h ${m}m ${String(s).padStart(2, "0")}s`;
  }
  return { ended: left === 0, countdown };
}

function SaleBar() {
  const { ended, countdown } = useSaleCountdown();

  return (
    <div className="pdp-marquee cro2-salebar" role="region" aria-label="Promotion">
      {ended ? (
        <p className="cro2-salebar-text">Free shipping + cash on delivery nationwide</p>
      ) : (
        <p className="cro2-salebar-text">
          <strong>12.12 Christmas Sale</strong>
          <span className="cro2-salebar-sep" aria-hidden> · </span>
          <span className="cro2-salebar-perk">Free shipping + cash on delivery nationwide</span>
          <span className="cro2-salebar-sep" aria-hidden> · </span>
          <span className="cro2-salebar-timer">
            ends in <time aria-live="off">{countdown || " "}</time>
          </span>
        </p>
      )}
    </div>
  );
}

function useCountdown(hours: number) {
  const [target] = useState(() => Date.now() + hours * 3600 * 1000);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (24 * 3600 * 1000));
  const h = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
  const m = Math.floor((diff % (3600 * 1000)) / 60000);
  return { d, h, m };
}

const CLINICAL_STATS = [
  { label: "More Drive", value: 92 },
  { label: "Best Nights", value: 87 },
  { label: "Deeper Sleep", value: 79 },
  { label: "Better Mood", value: 74 },
];

const INGREDIENTS_HIM_SHORT = [
  { name: "Tongkat Ali Extract", desc: "Boosts testosterone naturally. Supports energy, stamina, and male performance." },
  { name: "Maca Root Extract", desc: "Enhances stamina, libido, and overall vitality. A time-tested adaptogen." },
  { name: "Panax Ginseng Extract", desc: "Improves circulation, mental focus, and sexual performance." },
  { name: "Lactobacillus Rhamnosus", desc: "Supports gut balance, hormone regulation, and confidence." },
  { name: "Zinc", desc: "Critical for testosterone production and male reproductive health." },
  { name: "L-Arginine", desc: "Supports nitric oxide production for healthy blood flow and performance." },
];

const INGREDIENTS_HER_SHORT = [
  { name: "Ashwagandha", desc: "Supports stress control, mood balance, and hormonal wellness." },
  { name: "Red Maca Root", desc: "Supports libido, stamina, and natural hormonal balance." },
  { name: "Dong Quai", desc: "Supports menstrual balance, circulation, and reproductive wellness." },
  { name: "Chaste Berry", desc: "Supports hormonal regulation and cycle stability." },
  { name: "Zinc", desc: "Supports immune function and healthy hormone production." },
  { name: "Lactobacillus Rhamnosus", desc: "Supports gut balance, immune function, and nutrient absorption." },
];

const BENEFITS_LIST = [
  "Boosts natural drive and stamina",
  "Restores confidence in the bedroom",
  "Deepens emotional connection with your partner",
  "Improves mood and reduces everyday stress",
  "Promotes deeper, more restorative sleep",
  "Plant-based, with no harsh stimulants",
];

type CbTab = "results" | "ingredients" | "usage" | "benefits" | "couples" | "faq";

const CB_TABS: { id: CbTab; label: string; desktopOnly?: boolean }[] = [
  { id: "couples", label: "Real Couples" },
  { id: "results", label: "Clinical Results" },
  { id: "usage", label: "How To Use" },
  { id: "benefits", label: "Why Desire" },
  { id: "faq", label: "FAQ", desktopOnly: true },
];

const CB_FAQS = [
  { question: "Will this actually work for me?", answer: "For most couples, yes. Desire isn't a magic pill. It works by <strong>easing the physical and chemical barriers</strong> that quietly block desire, like stress, low energy and hormonal imbalance. <em>Once your body is back in balance, closeness comes more naturally.</em>" },
  { question: "What if I'm on other medications?", answer: "Desire is made with <strong>plant-based ingredients</strong> and no synthetic stimulants. Still, every body is different. <em>If you take prescription medication, especially for your heart or blood pressure, please check with your doctor before starting.</em> Email us anytime and we'll send you the full ingredient list." },
  { question: "How long until I feel something?", answer: "Many customers notice a shift within <strong>10–15 days</strong>: more energy, a better mood, less stress. Deeper changes, like stronger desire, better performance and better lubrication, usually build over <strong>4–6 weeks</strong> of daily use. Results vary from person to person." },
  { question: "What if we haven't been intimate in months?", answer: "That's more common than you think, and there's no shame in it. DESIRE is a <strong>daily wellness ritual</strong> that gently supports your body's natural energy, mood, and comfort over time. <em>Many of our happiest customers started from exactly where you are now.</em>" },
  { question: "Isn't this just another supplement?", answer: "No. Supplements are generic. DESIRE is <strong>specifically engineered for couples who've lost their intimacy</strong>. Every ingredient was chosen for a specific reason: to support hormonal balance, mood, energy, and desire." },
  { question: "What about side effects?", answer: "Desire is made with plant-based ingredients and is generally well tolerated. Many customers report <strong>more energy</strong> and <strong>better sleep</strong>. As with any supplement, <em>stop use and talk to your doctor if you feel unwell, or before starting if you're pregnant, nursing, or have a health condition.</em>" },
  { question: "Do both partners need to take it?", answer: "It works better when both partners take it - that's why we have <strong>For Her and For Him formulations</strong>. But you can absolutely start solo and bring your partner in later." },
  { question: "Is Desire safe to take daily?", answer: "Yes, it's made for daily use. Desire uses <strong>clinically-studied natural ingredients</strong>, with no prescription needed and no harsh stimulants. If you have a health condition, check with your doctor first." },
  { question: "Will my partner notice the difference?", answer: "Most couples say yes. <strong>87% of partners</strong> in our 30-day study reported feeling more physically and emotionally connected. <em>That is the whole point: it is not just for you, it is for both of you.</em>" },
  { question: "How discreet is the shipping?", answer: "Very. Orders ship in <strong>plain, unbranded packaging</strong> with no mention of Desire or its contents on the outside. <em>Only you will know what is inside.</em>" },
  { question: "When is the best time of day to take it?", answer: "Most people take Desire <strong>in the morning with breakfast</strong> for all-day energy and focus. You can also take it 30–60 minutes before intimacy for an extra boost." },
  { question: "How long will one bottle last?", answer: "Each bottle is a <strong>30-day supply</strong> when taken as directed (2 gummies daily). For best results, we recommend the 3-bottle bundle: the full 90-day cycle is when most people feel the deepest, lasting change." },
];

const CB_COUPLE_VIDEOS = [
  {
    src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20Aliyah%20Testimonial%20UGC-2.mp4",
    name: "Aliyah",
    sub: "23 years old",
  },
  {
    src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20Shorts%203.mp4",
    name: "John & Maureen",
    sub: "3 years Together",
  },
  {
    src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%200502(1).mp4",
    name: "Roy & Angela",
    sub: "6 years Together",
  },
  {
    src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20task%203%20edit%203-2%20(1).mp4",
    name: "Angelo",
    sub: "33 years old",
  },
];

function CouplesPanel() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const expandedRef = useRef<HTMLVideoElement | null>(null);
  const active = activeIdx !== null ? CB_COUPLE_VIDEOS[activeIdx] : null;

  useEffect(() => {
    if (active && expandedRef.current) {
      expandedRef.current.currentTime = 0;
      expandedRef.current.play().catch(() => {});
      expandedRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  return (
    <div className="cb-tab-panel" key="couples">
      <h3 className="cb-panel-title">
        Real couples, <em>real stories.</em>
      </h3>
      <p className="cb-panel-sub">
        Hear what real Filipino couples are saying about Desire.
      </p>
      <div className="cb-couples-grid">
        {CB_COUPLE_VIDEOS.map((v, i) => (
          <div key={v.name} className="cb-couple-card">
            <button
              type="button"
              className={`cb-couple-media cb-couple-media-btn${activeIdx === i ? " is-active" : ""}`}
              onClick={() => setActiveIdx(i)}
              aria-label={`Play ${v.name} testimonial`}
            >
              <video
                src={v.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="cb-couple-video"
              />
            </button>
            <div className="cb-couple-name">{v.name}</div>
            <div className="cb-couple-sub">{v.sub}</div>
          </div>
        ))}
      </div>
      {active && (
        <div className="cb-couple-expanded">
          <video
            ref={expandedRef}
            key={active.src}
            src={active.src}
            controls
            autoPlay
            playsInline
            className="cb-couple-expanded-video"
          />
          <div className="cb-couple-expanded-meta">
            <div className="cb-couple-name">{active.name}</div>
            <div className="cb-couple-sub">{active.sub}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function FaqPanel() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [showAll, setShowAll] = useState(false);
  const FAQ_PREVIEW = 5;
  const visibleFaqs = showAll ? CB_FAQS : CB_FAQS.slice(0, FAQ_PREVIEW);
  return (
    <div className="cb-tab-panel" key="faq">
      <div className="cro2-faq-head">
        <div className="cro2-eyebrow"><span className="dot" aria-hidden />FAQ</div>
        <h3 className="cb-panel-title" id="cro2-faq-heading">
          The questions you're <em>too shy to ask.</em>
        </h3>
        <p className="cb-panel-sub">Straight answers to what couples ask us most.</p>
      </div>
      <div className="cb-faq-list">
        {visibleFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className={`cb-faq-item${isOpen ? " open" : ""}`}>
              <button
                type="button"
                className="cb-faq-trigger"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <span className="cro2-faq-num" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                <span className="cb-faq-q">{faq.question}</span>
                <span className="cb-faq-icon cro2-faq-icon" aria-hidden="true"><Plus size={18} strokeWidth={2.5} /></span>
              </button>
              <div className={`cb-faq-answer cro2-faq-answer${isOpen ? " open" : ""}`}>
                <div className="cro2-faq-answer-inner">
                  <div className="cb-faq-body" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {CB_FAQS.length > FAQ_PREVIEW && (
        <button
          type="button"
          className="cro2-faq-more"
          aria-expanded={showAll}
          onClick={() => {
            if (showAll && openIdx >= FAQ_PREVIEW) setOpenIdx(-1);
            setShowAll((v) => !v);
          }}
        >
          {showAll ? "See less" : `See more questions (${CB_FAQS.length - FAQ_PREVIEW})`}
        </button>
      )}
    </div>
  );
}

// Button between sections that takes the shopper back up to the buy box.
function BackToBuy({ countdown, onClick }: { countdown: string | null; onClick: (e: { preventDefault: () => void }) => void }) {
  return (
    <div className="cro2-back-to-buy">
      <a href="#buy" className="pdp-cta cro2-back-to-buy-btn" onClick={onClick}>
        <strong>Claim my 12.12 deal</strong>
        <span aria-hidden>→</span>
      </a>
      <p className="cro2-back-to-buy-note">
        <span><Truck size={16} aria-hidden /> Free shipping</span>
        <span><Package size={16} aria-hidden /> Cash on delivery</span>
        {countdown && (
          <span><Clock size={16} aria-hidden /> Sale ends in: <strong>{countdown}</strong></span>
        )}
      </p>
    </div>
  );
}

function ClinicalProofBox({ variant = "him" }: { variant?: ProductVariant }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [animate, setAnimate] = useState(false);
  const [activeTab, setActiveTab] = useState<CbTab>("couples");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const ingredients =
    variant === "her"
      ? INGREDIENTS_HER_SHORT
      : variant === "couple"
        ? [...INGREDIENTS_HIM_SHORT.slice(0, 3), ...INGREDIENTS_HER_SHORT.slice(0, 3)]
        : INGREDIENTS_HIM_SHORT;

  return (
    <div className="cb-wrap">
      <div className="cb-eyebrow">Tell me about:</div>

      <div className="cb-tabs cro2-tabs" role="tablist" aria-label="Product information">
        {CB_TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`cb-tab ${isActive ? "active" : ""}${t.desktopOnly ? " cb-tab-desktop" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div ref={ref} className="clinical-box-v2 cb-with-tabs">
        {activeTab === "results" && (
          <div className="cb-tab-panel" key="results">
            <div className="cb-header">
              <div className="cb-header-left">
                <span className="cb-trust-pill">
                  <span className="cb-trust-check" aria-hidden="true">✓</span>
                  Verified by Independent Lab
                </span>
                <h3 className="cb-headline">
                  Clinically <em>Proven</em> Results.
                </h3>
                <p className="cb-sub">Tested with real Filipino couples over 30 days.</p>
              </div>
              <div className="cb-study-block">
                <div className="cb-study-num">30</div>
                <div className="cb-study-label">Day Study</div>
              </div>
            </div>

            <div className="cb-stats">
              {CLINICAL_STATS.map((stat) => (
                <div key={stat.label} className="cb-stat-row">
                  <div className="cb-stat-name">{stat.label}</div>
                  <div
                    className="cb-stat-bar"
                    role="progressbar"
                    aria-label={`${stat.label}: ${stat.value}%`}
                    aria-valuenow={stat.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="cb-stat-fill"
                      style={{ width: animate ? `${stat.value}%` : "0%" }}
                    />
                  </div>
                  <div className="cb-stat-num">{stat.value}%</div>
                </div>
              ))}
            </div>

            <a className="cb-link" href="/our-science">View third-party study report</a>

            <div className="cb-info-pills">
              <div className="cb-pill">
                <div className="cb-pill-icon" aria-hidden="true">◆</div>
                <div className="cb-pill-text">
                  <div className="cb-pill-label">Active Ingredients</div>
                  <div className="cb-pill-value">6 Clinically-Studied</div>
                </div>
              </div>
              <div className="cb-pill">
                <div className="cb-pill-icon" aria-hidden="true">⚡</div>
                <div className="cb-pill-text">
                  <div className="cb-pill-label">First Results</div>
                  <div className="cb-pill-value">In 14 Days</div>
                </div>
              </div>
            </div>

            <div className="cb-guarantee">
              <div className="cb-guarantee-icon" aria-hidden="true">✓</div>
              <div className="cb-guarantee-content">
                <div className="cb-guarantee-title">Give It a Full 30 Days</div>
                <div className="cb-guarantee-desc">
                  Take DESIRE daily and follow the guide. <em>It's built to actually work</em> when you show up for it consistently.
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "ingredients" && (
          <div className="cb-tab-panel" key="ingredients">
            <h3 className="cb-panel-title">
              Six ingredients. <em>One purpose.</em>
            </h3>
            <p className="cb-panel-sub">
              Each one carefully chosen, dosed, and tested to bring back the spark.
            </p>
            <div className="cb-ing-list">
              {ingredients.map((ing) => (
                <div key={ing.name} className="cb-ing-row">
                  <div className="cb-ing-name">{ing.name}</div>
                  <p className="cb-ing-desc">{ing.desc}</p>
                </div>
              ))}
            </div>
            <a className="cb-link" href="/our-science">See full ingredient breakdown</a>
          </div>
        )}

        {activeTab === "usage" && (
          <div className="cb-tab-panel" key="usage">
            <h3 className="cb-panel-title">
              Simple <em>daily ritual.</em>
            </h3>
            <p className="cb-panel-sub">Take consistently for 14 days to feel the first results.</p>
            <div className="cb-usage-table">
              <div className="cb-usage-cols">
                <span>When</span>
                <span>Daily Dose</span>
              </div>
              <div className="cb-usage-head">EVERY MORNING</div>
              <div className="cb-usage-row">
                <div className="cb-usage-when">
                  <div className="cb-usage-when-main">With breakfast</div>
                  <div className="cb-usage-when-sub">For all-day drive</div>
                </div>
                <div className="cb-usage-dose">
                  <div className="cb-usage-dose-main">2 gummies</div>
                  <div className="cb-usage-dose-sub">Daily serving</div>
                </div>
              </div>
              <div className="cb-usage-head">BEFORE INTIMACY</div>
              <div className="cb-usage-row">
                <div className="cb-usage-when">
                  <div className="cb-usage-when-main">30–60 min before</div>
                  <div className="cb-usage-when-sub">Optional boost</div>
                </div>
                <div className="cb-usage-dose">
                  <div className="cb-usage-dose-main">2 gummies</div>
                  <div className="cb-usage-dose-sub">Extra spark</div>
                </div>
              </div>
            </div>
            <ul className="cb-usage-tips">
              <li>Best taken with water.</li>
              <li>Safe for daily use, no cycling required.</li>
              <li>Store in a cool, dry place.</li>
            </ul>
          </div>
        )}

        {activeTab === "benefits" && (
          <div className="cb-tab-panel" key="benefits">
            <h3 className="cb-panel-title">
              Take your relationship <em>to the next level.</em>
            </h3>
            <ul className="cb-benefits-list">
              {BENEFITS_LIST.map((b) => (
                <li key={b} className="cb-benefit-row">
                  <span className="cb-benefit-check" aria-hidden="true">✓</span>
                  <span className="cb-benefit-text">{b}</span>
                </li>
              ))}
            </ul>
            <div className="cb-guarantee">
              <div className="cb-guarantee-icon" aria-hidden="true">✓</div>
              <div className="cb-guarantee-content">
                <div className="cb-guarantee-title">Give It a Full 30 Days</div>
                <div className="cb-guarantee-desc">
                  Take DESIRE daily and follow the guide. <em>It's built to actually work</em> when you show up for it consistently.
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "couples" && (
          <CouplesPanel />
        )}

        {activeTab === "faq" && (
          <FaqPanel />
        )}
      </div>
    </div>
  );
}

const CS_STATS = [
  { id: 1, label: "Increased Drive", value: 92, icon: TrendingUp },
  { id: 2, label: "Deeper Emotions", value: 87, icon: Heart },
  { id: 3, label: "Deeper Sleep", value: 79, icon: BedDouble },
  { id: 4, label: "Better Mood", value: 74, icon: Smile },
];

// /cro2 science block: clinical stats, certifications and the deal CTA in one panel.
// Counts from the current value to `target` over `ms` (ease-out). Used to count up on enter, down to 0 on leave.
function useCountTo(target: number, ms = 1400) {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);
  useEffect(() => {
    const from = valueRef.current;
    if (from === target) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { valueRef.current = target; setValue(target); return; }
    const duration = target > from ? ms : ms * 0.6;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = Math.round(from + (target - from) * eased);
      valueRef.current = v;
      setValue(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

function SciStatCard({ stat, active, delay }: { stat: (typeof CS_STATS)[number]; active: boolean; delay: number }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (!active) { setGo(false); return; }
    const id = window.setTimeout(() => setGo(true), delay);
    return () => window.clearTimeout(id);
  }, [active, delay]);
  const n = useCountTo(go ? stat.value : 0);
  const Icon = stat.icon;
  return (
    <li className="cro2-sci-stat">
      <span className="cro2-sci-stat-icon"><Icon size={20} aria-hidden /></span>
      <strong className="cro2-sci-stat-num" aria-hidden>{n}%</strong>
      <span className="cro2-sci-stat-label">{stat.label}</span>
      <span className="sr-only">{stat.value}% reported {stat.label.toLowerCase()}</span>
    </li>
  );
}

function ScienceProofSection({ countdown, onClick, variant }: { countdown: string | null; onClick: (e: { preventDefault: () => void }) => void; variant: ProductVariant }) {
  const ref = useRef<HTMLUListElement | null>(null);
  const [inView, setInView] = useState(false);

  // In view: count up. Out of view: count back down to 0, so it plays again next time.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cro2-sci" style={{ position: "relative", isolation: "isolate" }}>
      <FloatingFlakes seed={167} count={14} edges behind />
      <div className="cro2-sci-inner">
        <header className="cro2-sci-head">
          <span className="cro2-sci-pill"><FlaskConical size={16} aria-hidden /> Clinical Study Results</span>
          <h2 className="cro2-sci-title">Don't take our word for it. <em>Take theirs.</em></h2>
          <p className="cro2-sci-rule"><span>3,500+ couples. 30 days. Here's what they reported.</span></p>
        </header>

        <p className="cro2-sci-stats-head">After 30 days <em>of Desire</em></p>
        <ul className="cro2-sci-stats" ref={ref} aria-label="Reported after 30 days of Desire">
          {CS_STATS.map((stat, i) => (
            <SciStatCard key={stat.id} stat={stat} active={inView} delay={i * 120} />
          ))}
        </ul>
        <div className="cro2-sci-lab">
          <Link to="/our-science" className="cro2-sci-lab-btn">See our lab results <ChevronRight size={18} strokeWidth={2.5} aria-hidden /></Link>
        </div>

      </div>
    </section>
  );
}

// "Our commitment to you" (client copy, same promise as the home page Guarantee; /cro2 only).
const MESSENGER_URL = "https://m.me/DesireGummiesPH";
function CommitmentSection() {
  return (
    <section className="cro2-promise" aria-labelledby="cro2-promise-title">
      <div className="cro2-promise-inner">
        <div className="cro2-promise-head">
          <span className="cro2-promise-badge" aria-hidden><ShieldCheck size={30} strokeWidth={1.8} /></span>
          <p className="cro2-eyebrow">Our commitment to you</p>
          <h2 id="cro2-promise-title" className="cro2-promise-title">Give it 30 days. <em>We'll be right here.</em></h2>
        </div>
        <div className="cro2-promise-grid">
          <article className="cro2-promise-card">
            <span className="cro2-promise-icon"><CalendarDays size={22} aria-hidden /></span>
            <h3>We commit when you commit.</h3>
            <p>Take Desire daily, follow the guide, and give your body the full 30 days.</p>
          </article>
          <article className="cro2-promise-card">
            <span className="cro2-promise-icon"><MessageCircle size={22} aria-hidden /></span>
            <h3>Still not feeling it? Talk to us.</h3>
            <p>If you took it daily for 30 days and still don’t feel a positive change in your mood, energy, or drive, we’ll respond within 24 hours and help make it right.</p>
          </article>
        </div>
        <div className="cro2-promise-cta">
          <a className="cro2-promise-btn" href={MESSENGER_URL} target="_blank" rel="noopener noreferrer">
            <svg className="cro2-commit-msgr" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.98-.87a.8.8 0 0 1 .53-.04c.91.25 1.88.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z"/></svg>
            <span>Message us on Messenger</span>
            <ArrowRight size={18} aria-hidden />
          </a>
          <p className="cro2-promise-note">We reply within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}

// "How to use" + "The 90-day challenge" (client copy, /cro2 only).
function HowToUseSection() {
  const days = [
    { range: "Days 1–30", text: "Help kickstart your drive, energy, and mood." },
    { range: "Days 31–60", text: "Feel more balanced, confident, and in control." },
    { range: "Days 61–90", text: "Maintain your progress and long-term wellness." },
  ];
  return (
    <section className="cro2-howto2" aria-labelledby="cro2-howto-title">
      <div className="cro2-howto2-inner">
        <p className="cro2-howto2-eyebrow">How to use</p>
        <h2 id="cro2-howto-title" className="cro2-howto2-title">Two gummies. <em>That’s it.</em></h2>
        <div className="cro2-howto2-dose">
          <span className="cro2-howto2-img" role="img" aria-label="Two Desire gummies"><span className="cro2-howto2-track"><span className="cro2-howto2-slide"><img src="/images/cro3/gummy-heart.webp" alt="" width={480} height={455} loading="lazy" /><img src="/images/cro3/gummy-heart.webp" alt="" width={480} height={455} loading="lazy" /></span><span className="cro2-howto2-slide"><img src="/images/cro3/gummy-bolt.webp" alt="" width={480} height={455} loading="lazy" /><img src="/images/cro3/gummy-bolt.webp" alt="" width={480} height={455} loading="lazy" /></span><span className="cro2-howto2-slide" aria-hidden><img src="/images/cro3/gummy-heart.webp" alt="" width={480} height={455} loading="lazy" /><img src="/images/cro3/gummy-heart.webp" alt="" width={480} height={455} loading="lazy" /></span></span></span>
          <div className="cro2-howto2-dose-text">
            <h3>Take <em>2 gummies</em> daily</h3>
            <p>For consistent support and better results.</p>
          </div>
        </div>
        <div className="cro2-howto2-challenge">
          <p className="cro2-howto2-pill"><span>The 90-day challenge</span></p>
          <ol className="cro2-howto2-days">
            {days.map((d) => (
              <li key={d.range}>
                <span className="cro2-howto2-dot"><CalendarDays aria-hidden /></span>
                <h3>{d.range}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Rotating customer quote under the hero copy: the Real Stories couples, each with their own photo, name and words
// (a cut from their own review, words unchanged). One every 5 seconds with a soft crossfade; all quotes share one
// grid cell, so the card keeps the height of the longest one and nothing below it jumps.
const STORIES_BASE = "https://desirephilippines.b-cdn.net/Shop%20Page/4th%20-%20Real%20Stories%20Section/";
const HERO_STORIES = [
  { name: "Lonz & Jesusa", img: STORIES_BASE + "story-1.webp", text: "Nung nagsimula kaming uminom ng Desire, bumalik po yung lambingan namin. Mas ganado siya!" },
  { name: "Rick & Bridge", img: STORIES_BASE + "story-2.webp", text: "But Desire gave us that extra boost. Mas may energy si Eddie, mas magaan ang pakiramdam ko." },
  { name: "Mark & Liza", img: STORIES_BASE + "ChatGPT%20(1).webp", text: "Nung sinubukan namin ang Desire, parang honeymoon ulit. Mas malambing, mas masaya, mas konektado kami pareho." },
  { name: "Anna & Vic", img: STORIES_BASE + "ChatGPT.webp", text: "Nung nag-start ako ng Desire, nagbago yung feeling ko. Mas may confidence." },
];
function HeroQuotes({ variant }: { variant: ProductVariant }) {
  const list = HERO_STORIES;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { setIdx(0); }, [variant]);
  useEffect(() => {
    if (paused || list.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % list.length), 5000);
    return () => clearInterval(id);
  }, [paused, list.length, variant]);
  return (
    <div
      className="cro2-hero-quote"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-live="polite"
    >
      {list.map((q, i) => (
        <figure key={q.name} className={`cro2-hero-quote-slide${i === idx % list.length ? " is-active" : ""}`} aria-hidden={i !== idx % list.length}>
          <span className="cro2-hero-quote-avatar has-photo" aria-hidden><img src={q.img} alt="" width={48} height={48} loading="lazy" decoding="async" /></span>
          <div>
            <blockquote>“{q.text}”</blockquote>
            <figcaption>{q.name} · Verified buyers</figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}

// from: "cro2" on /cro2, "shop" on the shop URL (/products/desire-for-men), so cart and checkout lead back to the right page.
// onVariantChange: the route keeps ?variant= in the URL in step with the For Him/Her/Couple tabs.
export function ProductCro2({
  initialVariant = "him",
  from = "cro2",
  onVariantChange,
}: { initialVariant?: ProductVariant; from?: "cro2" | "shop"; onVariantChange?: (v: ProductVariant) => void } = {}) {
  const navigate = useNavigate();
  const [currentImg, setCurrentImg] = useState(0);
  const [variant, setVariantState] = useState<ProductVariant>(initialVariant);
  const setVariant = (v: ProductVariant) => { setVariantState(v); onVariantChange?.(v); };
  // URL changed (back/forward, or a link with ?variant=): follow it.
  useEffect(() => { setVariantState(initialVariant); }, [initialVariant]);
  const [selectedBundle, setSelectedBundle] = useState(initialVariant === "couple" ? 2 : 3);
  const [zoomedFreebie, setZoomedFreebie] = useState<{ img: string; title: string } | null>(null);
  // Phones: the video testimonials are four small tiles; tapping one opens it big, with sound.
  const [vidModal, setVidModal] = useState<{ src: string; name: string } | null>(null);
  useEffect(() => {
    if (!vidModal) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setVidModal(null); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [vidModal]);
  const { d, h, m } = useCountdown(48);

  const PRODUCT_IMAGES =
    variant === "her" ? PRODUCT_IMAGES_HER :
    variant === "couple" ? PRODUCT_IMAGES_COUPLE :
    PRODUCT_IMAGES_HIM;

  const BUNDLES = variant === "couple" ? BUNDLES_COUPLE : BUNDLES_HIM;

  const ALL_PRODUCT_IMAGES = Array.from(
    new Map([...PRODUCT_IMAGES_HIM, ...PRODUCT_IMAGES_HER, ...PRODUCT_IMAGES_COUPLE].map((img) => [img.src, img])).values()
  );

  // Preload all variant images on mount so switching is instant
  useEffect(() => {
    ALL_PRODUCT_IMAGES.forEach((img) => {
      const i = new Image();
      i.src = img.src;
    });
  }, []);

  // Reset to first image whenever the variant changes
  useEffect(() => {
    setCurrentImg(0);
  }, [variant]);

  // Reset to the popular bundle when variant changes (couple has 2 tiers, others have 3),
  // unless a click asked for a specific tier (the couple cross-sell opens on 1 set).
  const nextBundleRef = useRef<number | null>(null);
  useEffect(() => {
    setSelectedBundle(nextBundleRef.current ?? (variant === "couple" ? 2 : 3));
    nextBundleRef.current = null;
  }, [variant]);

  const bundle = BUNDLES.find((b) => b.id === selectedBundle) ?? BUNDLES[BUNDLES.length - 1];

  // The gallery (image + thumbnail row + badge + button) can be taller than the screen.
  // Its sticky `top` is lowered (even negative) so its bottom stays reachable while it sticks.
  const galleryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const update = () => {
      const top = Math.min(110, window.innerHeight - el.offsetHeight - 16);
      el.style.setProperty("--cro2-sticky-top", `${top}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // Estimated delivery window, worked out on the client from today's date (Metro Manila 2-4 days, provincial 4-8 days).
  const [deliveryEta, setDeliveryEta] = useState<{ mm: string; prov: string } | null>(null);
  useEffect(() => {
    const day = (n: number) => { const x = new Date(); x.setDate(x.getDate() + n); return x; };
    const range = (a: number, b: number) => {
      const s = day(a), e = day(b);
      const mon = (x: Date) => x.toLocaleDateString("en-US", { month: "short" });
      return mon(s) === mon(e) ? `${mon(s)} ${s.getDate()}–${e.getDate()}` : `${mon(s)} ${s.getDate()} – ${mon(e)} ${e.getDate()}`;
    };
    setDeliveryEta({ mm: range(2, 4), prov: range(4, 8) });
  }, []);
  const { ended: saleEnded, countdown: saleCountdown } = useSaleCountdown();
  const scrollToBuy = (e?: { preventDefault: () => void }) => {
    e?.preventDefault();
    document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Order Now: for 1 or 2 bottles of Him or Her, a pop-up first offers the other formula,
  // which turns the order into the matching Couple Set (1 bottle -> 1 Set, 2 bottles -> 2 Sets).
  // 3 bottles and Couple orders have no matching set, so they go straight to checkout.
  // Checkout is direct: the cart is replaced with this one order and we skip the cart page.
  const [upsellOpen, setUpsellOpen] = useState(false);
  const upsellSets = variant !== "couple" && bundle.id <= BUNDLES_COUPLE.length ? bundle.id : 0;
  // Couple 1 Set: the pop-up offers a second set, making it Couple 2 Sets (2 Him + 2 Her).
  const coupleUpgrade = variant === "couple" && bundle.id < BUNDLES_COUPLE.length;
  const handleCheckout = () => {
    if (upsellSets || coupleUpgrade) setUpsellOpen(true);
    else checkoutWith(bundle);
  };
  useEffect(() => {
    if (!upsellOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setUpsellOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [upsellOpen]);

  const checkoutWith = (bundle: { id: number; name: string; price: number; original: number; supply: string }, orderVariant: "him" | "her" | "couple" = variant) => {
    const variantName =
      orderVariant === "her" ? "Desire for <em>Women</em>" :
      orderVariant === "couple" ? "Desire <em>for Couple</em>" :
      "Desire for <em>Men</em>";
    const variantTag =
      orderVariant === "her" ? "For Her" :
      orderVariant === "couple" ? "For Couple" :
      "For Him";
    // Cart thumbnail: plain jars matching the order (e.g. /images/cro2/jars/him-3.webp, couple-2.webp).
    const image = `/images/cro2/jars/${orderVariant}-${Math.min(bundle.id, orderVariant === "couple" ? 2 : 3)}.webp`;
    const isCouple = orderVariant === "couple";
    const coupleBaseSetPrice = 1598;
    const bundleSize = isCouple ? bundle.id : bundle.id;
    const isBundle = isCouple ? bundle.id > 1 : bundleSize > 1;
    setCart([]);
    addToCart({
      id: `${orderVariant}-${bundle.id}`,
      variant: orderVariant,
      bundleId: bundle.id,
      name: variantName,
      meta: isCouple
        ? `${bundle.id} ${bundle.id === 1 ? "Set" : "Sets"} (1 Men + 1 Women each) · ${bundle.supply}`
        : `${bundle.name} · ${bundle.supply}`,
      tag: variantTag,
      unitPrice: bundle.price,
      image,
      isBundle,
      bundleSize,
      basePrice: isCouple ? coupleBaseSetPrice : 899,
      originalPrice: bundle.original,
      bundleLabel: bundle.name,
    });
    setUpsellOpen(false);
    document.body.style.overflow = "";
    void navigate({ to: "/checkout", search: { from } }).then(() => window.scrollTo(0, 0));
  };

  // Phones: the gallery is a swipeable row of slides (scroll-snap) with dots instead of thumbnails.
  const slidesRef = useRef<HTMLDivElement>(null);
  const slideIdx = () => {
    const el = slidesRef.current;
    return el && el.clientWidth ? Math.round(el.scrollLeft / el.clientWidth) : 0;
  };
  const onSlidesScroll = () => {
    const i = slideIdx();
    if (i !== currentImg && i >= 0 && i < PRODUCT_IMAGES.length) setCurrentImg(i);
  };
  const goToSlide = (i: number) => {
    const el = slidesRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    setCurrentImg(i);
  };
  // Keep the slides in step when the image changes from elsewhere (e.g. switching Him / Her / Couple).
  useEffect(() => {
    const el = slidesRef.current;
    if (el && el.offsetParent && slideIdx() !== currentImg) el.scrollTo({ left: currentImg * el.clientWidth });
  }, [currentImg, PRODUCT_IMAGES]);

  // Phones: the story cards show one at a time, with arrows at the sides (wraps around at the ends).
  const storiesRef = useRef<HTMLDivElement>(null);
  // Phones: the comparison table shows its first rows, then "View all".
  const [compOpen, setCompOpen] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const stepStories = (dir: 1 | -1, el: HTMLDivElement | null = storiesRef.current) => {
    if (!el || el.children.length < 2) return;
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    let to = el.scrollLeft + dir * step;
    if (to > max + 4) to = 0;
    else if (to < -4) to = max;
    el.scrollTo({ left: to, behavior: "smooth" });
  };

  const prev = () => setCurrentImg((p) => (p - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length);
  const next = () => setCurrentImg((p) => (p + 1) % PRODUCT_IMAGES.length);

  // Touch swipe support
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <>
      {/* Section 1: Sale bar with live countdown */}
      <SaleBar />

      <ProductNav cartFrom={from} />

      <main className="pdp-main cro2-page">
        {/* Section 3: Hero */}
        <section className="pdp-hero" style={{ position: "relative", isolation: "isolate" }}>
          <FloatingFlakes seed={197} count={44} edges behind />
          <div className="pdp-hero-grid">
            {/* Gallery: big square image on top, thumbnail row underneath */}
            <div className="pdp-gallery cro2-gallery" ref={galleryRef}>
              <div className="pdp-gallery-main">
                <div className="pdp-thumbs">
                  {PRODUCT_IMAGES.map((img, idx) => (
                    <button
                      key={idx}
                      className={`pdp-thumb${idx === currentImg ? " active" : ""}`}
                      onClick={() => setCurrentImg(idx)}
                      aria-label={`View ${img.label}`}
                      aria-current={idx === currentImg}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className="pdp-thumb-img desire-img-loaded"
                        decoding={idx < 2 ? "sync" : "async"}
                        loading={idx < 2 ? "eager" : "lazy"}
                        fetchPriority={idx < 2 ? "high" : undefined}
                        width={120}
                        height={120}
                      />
                    </button>
                  ))}
                </div>
                <div className="pdp-main-image" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
                  <div className="pdp-main-image-inner" aria-label={`Product image ${currentImg + 1}`}>
                    <img
                      src={PRODUCT_IMAGES[currentImg].src}
                      alt={PRODUCT_IMAGES[currentImg].label}
                      className="pdp-main-img desire-img-loaded"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                      width={600}
                      height={600}
                    />
                  </div>
                  </div>
              </div>
              <div className="cro2-slides-wrap">
                <div className="cro2-slides" ref={slidesRef} onScroll={onSlidesScroll} aria-label="Product images">
                  {PRODUCT_IMAGES.map((img, idx) => (
                    <div key={img.src} className="cro2-slide" aria-label={`Image ${idx + 1} of ${PRODUCT_IMAGES.length}`}>
                      <img
                        src={img.src}
                        alt={img.label}
                        decoding="async"
                        loading={idx === 0 ? "eager" : "lazy"}
                        width={600}
                        height={600}
                      />
                    </div>
                  ))}
                </div>
                <span className="cro2-slides-count" aria-hidden>{currentImg + 1}/{PRODUCT_IMAGES.length}</span>
                <div className="cro2-slides-dots">
                  {PRODUCT_IMAGES.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      className={`cro2-slides-dot${idx === currentImg ? " is-on" : ""}`}
                      aria-label={`Show image ${idx + 1}`}
                      aria-current={idx === currentImg}
                      onClick={() => goToSlide(idx)}
                    />
                  ))}
                </div>
              </div>
              {/* Hidden preloader: keeps every variant's images warm in the browser cache */}
              <div aria-hidden className="pdp-preloader">
                {ALL_PRODUCT_IMAGES.map((img) => (
                  <img key={img.src} src={img.src} alt="" decoding="async" loading="lazy" />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="pdp-info cro2-info" id="buy">
              <div className="pdp-header">
                <div className="cro2-rating-gold" aria-label="Rated 4.8 out of 5 stars">
                  <span className="cro2-gold-stars" aria-hidden="true">
                    {[1, 1, 1, 1, 0.8].map((fill, i) => (
                      <span key={i} className="cro2-gold-star">
                        <svg viewBox="0 0 24 24" className="is-empty"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>
                        <span className="cro2-gold-star-fill" style={{ width: `${fill * 100}%` }}>
                          <svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>
                        </span>
                      </span>
                    ))}
                  </span>
                  <a href="#reviews" className="cro2-rating-link">4.8 · 16,225 verified reviews</a>
                </div>
                <p className="cro2-hero-product">
                  Desire for {variant === "her" ? "Women" : variant === "couple" ? "Couples" : "Men"}
                </p>
                <h1 className="pdp-title cro2-hero-title">
                  {variant === "her" ? (
                    <>Low mood, no desire, feeling dry? <em>Start with your balance.</em></>
                  ) : variant === "couple" ? (
                    <>Too tired, too stressed, too distant? <em>Start together.</em></>
                  ) : (
                    <>Low drive, low energy, losing confidence? <em>Start with your hormones.</em></>
                  )}
                </h1>
                <p className="pdp-desc">
                  The daily gummy 3,500+ Filipino couples trust to feel closer, more in the mood, and more connected, without harsh pills.
                </p>
                <HeroQuotes variant={variant} />
              </div>

              {/* Step 1, Variant */}
              <div className={`variant-segmented ${variant}`} role="tablist" aria-label="Pick your variant">
                <span className="slider" aria-hidden />
                {[
                  { id: "him", label: "For Him" },
                  { id: "her", label: "For Her" },
                  { id: "couple", label: "Couple Set" },
                ].map((v) => (
                  <button
                    key={v.id}
                    className={variant === v.id ? "active" : ""}
                    onClick={() => {
                      const v2 = v.id as ProductVariant;
                      // Same page, same component: only the variant state changes (no navigation).
                      setVariant(v2);
                    }}
                    aria-pressed={variant === v.id}
                    type="button"
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Step 2, Bundle */}

              {(() => {
                const unlockKey = variant === "couple" ? "unlockCouple" : "unlockHim";
                const unlockedFreebies = FREEBIES.filter((f) => selectedBundle >= f[unlockKey]);
                const totalFreebies = FREEBIES.length;
                const nextTier = BUNDLES.find((b) => b.id === selectedBundle + 1);
                const nextUnlocks = nextTier
                  ? FREEBIES.filter(
                      (f) => selectedBundle < f[unlockKey] && nextTier.id >= f[unlockKey],
                    )
                  : [];
                return (
                  <>
                    <div className="cro2-supply-head">
                      <h3>Choose your supply</h3>
                      <span>2 gummies a day</span>
                    </div>
                    <div className="bundle-list">
                      {BUNDLES.map((b) => {
                        const isActive = selectedBundle === b.id;
                        // One jar per bottle in the bundle; a couple set is one Him + one Her jar.
                        const bottles: string[] =
                          variant === "couple"
                            ? [...Array(b.id).fill(BOTTLE_HIM), ...Array(b.id).fill(BOTTLE_HER)]
                            : Array.from({ length: b.id }, () => (variant === "her" ? BOTTLE_HER : BOTTLE_HIM));
                        return (
                          <div key={b.id} className={`cro2-bundle-wrap${isActive ? " is-active" : ""}`}>
                            <div
                              className={`bundle-card cro2-bundle-card ${isActive ? "active" : ""}`}
                              onClick={() => setSelectedBundle(b.id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setSelectedBundle(b.id);
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              aria-pressed={isActive}
                            >
                              {b.isPopular && <span className="cro2-popular-tag"><Flame aria-hidden /> Most Popular</span>}
                              <span className="bundle-radio" aria-hidden />
                              <span className={`cro2-bottles count-${bottles.length}${variant === "couple" ? " is-couple" : ""}`} aria-hidden>
                                {bottles.map((src, i) => (
                                  <img key={i} src={src} alt="" loading="lazy" decoding="async" style={{ zIndex: bottles.length === 3 ? (i === 1 ? 3 : 1) : bottles.length - i }} />
                                ))}
                              </span>
                              <div className="bundle-info">
                                <span className="bundle-name">{b.name}</span>
                                <span className="cro2-bundle-days">
                                  {parseInt(b.supply, 10)} days supply <span className="cro2-bundle-dot" aria-hidden>•</span> <span className="cro2-bundle-perday">₱{b.perDay}/day</span>
                                </span>
                                <span className="cro2-bundle-save">
                                  <span>Save ₱{(b.original - b.price).toLocaleString()}</span>{" "}<span className="cro2-bundle-save-sep">•</span>{" "}<span>{Math.round(((b.original - b.price) / b.original) * 100)}% off</span>
                                </span>
                              </div>
                              <div className="bundle-prices">
                                <div className="bundle-price">₱{b.price.toLocaleString()}</div>
                                <div className="cro2-bundle-was">₱{b.original.toLocaleString()}</div>
                              </div>
                                {(() => {
                                  const freeCount = FREEBIES.filter((f) => b.id >= f[unlockKey]).length;
                                  const gift = hasGiftBox(variant, b.id);
                                  if (freeCount === 0 && !gift) return null;
                                  return (
                                    <span className="cro2-bundle-chips">
                                      {/* Phones: one combined pill, e.g. "+ 3 FREE e-books + gift box" */}
                                      <span className="cro2-bundle-combo">
                                        <Gift size={16} aria-hidden /> {freeCount > 0 ? `+ ${freeCount} FREE e‑books${gift ? " + gift box" : ""}` : "+ FREE gift box"}
                                      </span>
                                      {freeCount > 0 && (
                                        <span className="cro2-bundle-free">
                                          <Gift size={16} aria-hidden /> {"+ "}{freeCount}{" FREE e‑books"}
                                        </span>
                                      )}
                                      {gift && (
                                        <span className="cro2-bundle-giftbox">
                                          <img src={GIFT_BOX_IMG} alt="" width={22} height={19} loading="lazy" /> + FREE gift box
                                        </span>
                                      )}
                                    </span>
                                  );
                                })()}
                            </div>
                            {isActive && (
                              <div className="cro2-bundle-extra">
{(() => {
                      const topTier = BUNDLES[BUNDLES.length - 1];
                      const topLabel = topTier.tierLabel.toLowerCase();
                      if (unlockedFreebies.length === 0) {
                        return (
                          <p className="cro2-tier-nudge">
                            <strong>Get {totalFreebies} free e-books (worth ₱{FREEBIES_TOTAL_WORTH.toLocaleString()}) + a free gift box</strong> and save ₱{(topTier.original - topTier.price).toLocaleString()} with {topLabel}. That's just ₱{topTier.perDay}/day.{" "}
                            <button type="button" onClick={() => setSelectedBundle(topTier.id)}>Switch to {topLabel}</button>
                          </p>
                        );
                      }
                      return null;
                    })()}
{/* Freebies: one row — gift box (when included) | stacked e-book covers + count | worth (all 6) or "get all 6" */}
                    {unlockedFreebies.length > 0 && (() => {
                      const allIn = unlockedFreebies.length === totalFreebies;
                      const top = BUNDLES[BUNDLES.length - 1];
                      const covers = unlockedFreebies.slice(0, 3);
                      return (
                        <div className="cro2-free2">
                          <p className="cro2-free2-title"><Gift size={17} aria-hidden /> You're getting these FREE:</p>
                          <div className={`cro2-free2-row${hasGiftBox(variant, selectedBundle) ? "" : " no-box"}`}>
                            {hasGiftBox(variant, selectedBundle) && (
                              <div className="cro2-free2-item">
                                <img className="cro2-free2-box" src={GIFT_BOX_IMG} alt="" width={96} height={84} loading="lazy" />
                                <span className="cro2-free2-text"><strong>DESIRE <span className="cro2-nowrap">Gift Box</span></strong><em>Included</em></span>
                              </div>
                            )}
                            {hasGiftBox(variant, selectedBundle) && <span className="cro2-free2-div" aria-hidden />}
                            <div className="cro2-free2-item">
                              <span className={`cro2-free2-books n-${covers.length}`} aria-hidden>
                                {covers.map((f) => <img key={f.id} src={f.img} alt="" width={60} height={84} loading="lazy" />)}
                              </span>
                              <span className="cro2-free2-text"><strong>{unlockedFreebies.length} E‑Books</strong><em>Included</em></span>
                            </div>
                            {allIn ? (
                              <span className="cro2-free2-worth"><small>Worth</small><strong>₱{FREEBIES_TOTAL_WORTH.toLocaleString()}</strong></span>
                            ) : (
                              <button type="button" className="cro2-free2-worth is-more" onClick={() => setSelectedBundle(top.id)} aria-label={`Get all ${totalFreebies} e-books (worth ₱${FREEBIES_TOTAL_WORTH.toLocaleString()}) with ${top.tierLabel}`}>
                                <small>Get all {totalFreebies} e-books</small><strong>{top.tierLabel} <ArrowRight size={15} aria-hidden /></strong>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    

                    

                    {variant === "couple" ? (
                      <div className="cro2-cross-card is-note">
                        <Heart size={20} aria-hidden />
                        <p>
                          <strong>Each set = 2 bottles, one for each of you.</strong> Desire for Him (energy and drive) + Desire for Her (mood and desire). One parcel, one COD.
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="cro2-cross-card"
                        onClick={() => {
                          nextBundleRef.current = 1;
                          setVariant("couple");
                        }}
                      >
                        <Heart size={20} aria-hidden />
                        <p>
                          <strong>{variant === "her" ? "Want him to feel it too?" : "Want her to feel it too?"}</strong> Get the Couple Set (Him + Her) for ₱{BUNDLES_COUPLE[0].price.toLocaleString()}.
                        </p>
                        <ChevronRight size={20} aria-hidden className="cro2-cross-chev" />
                      </button>
                    )}
                  </>
                );
              })()}

              <button
                type="button"
                className="pdp-cta cro2-cta cro2-cta--cod"
                aria-label={`Order now, pay on delivery: ${bundle.tierLabel}, ₱${bundle.price.toLocaleString()}`}
                onClick={handleCheckout}
              >
                <span className="cro2-cta-main">Order Now · Pay on Delivery</span>
                <span className="cro2-cta-sub">{bundle.tierLabel} · ₱{bundle.price.toLocaleString()}</span>
              </button>

              <p className="cro2-cod-note">Pay the rider when it arrives. Free shipping. Plain outer box.</p>

              {variant !== "couple" && (
                <p className="cro2-gift-note">
                  <Gift size={19} aria-hidden />
                  <span>
                    <strong>{variant === "her" ? "Buying it for your wife?" : "Buying it for your husband?"}</strong> Order under your own name and number. It arrives in a plain box, so it can be a surprise.
                  </span>
                </p>
              )}

              <div className="cro2-eta">
                <p>
                  <Truck size={19} aria-hidden />
                  <span>
                    Estimated delivery{deliveryEta ? <>: Metro Manila <strong>{deliveryEta.mm}</strong> · Provincial <strong>{deliveryEta.prov}</strong></> : <>: Metro Manila <strong>2–4 days</strong> · Provincial <strong>4–8 days</strong></>}
                  </span>
                </p>
                <p>
                  <Smartphone size={19} aria-hidden />
                  <span>We'll text you to confirm. Keep your phone on so the rider can reach you.</span>
                </p>
              </div>

              <ul className="cro2-trust-icons" aria-label="Why order with us">
                <li><Banknote size={22} aria-hidden /> <span className="cro2-cod-full">Cash on Delivery</span><span className="cro2-cod-short">COD</span></li>
                <li><Truck size={22} aria-hidden /> Free shipping</li>
                <li><Package size={22} aria-hidden /> Discreet box</li>
                <li><ShieldCheck size={22} aria-hidden /> Lab tested</li>
              </ul>

              <div className="cro2-lab-card">
                <LabTestedBadge variant={variant} showFullResultsLink compact layout="card" />
              </div>


            </div>
          </div>
        </section>


        {/* Trust strip between the hero and the stories (client copy) */}
        <section className="cro2-proof-strip" aria-label="Why customers trust Desire">
          <div className="cro2-proof-track">
          <ul>
            <li>
              <Star size={24} fill="currentColor" strokeWidth={0} aria-hidden />
              <div><strong>16,225 reviews</strong><span>4.8 average rating</span></div>
            </li>
            <li>
              <FlaskConical size={24} aria-hidden />
              <div><strong>3 independent labs</strong><span>Eurofins · Vitaquest · Light Labs</span></div>
            </li>
            <li>
              <ShieldCheck size={24} aria-hidden />
              <div><strong>FDA-licensed importer</strong><span>LTO <em className="cro2-proof-nowrap">CFRR-RIVA-FI-1669496</em></span></div>
            </li>
            <li>
              <Zap size={24} aria-hidden />
              <div><strong>Feel it in 2 weeks</strong><span>with daily use</span></div>
            </li>
          </ul>
          <ul className="cro2-proof-dup" aria-hidden>
            <li>
              <Star size={24} fill="currentColor" strokeWidth={0} aria-hidden />
              <div><strong>16,225 reviews</strong><span>4.8 average rating</span></div>
            </li>
            <li>
              <FlaskConical size={24} aria-hidden />
              <div><strong>3 independent labs</strong><span>Eurofins · Vitaquest · Light Labs</span></div>
            </li>
            <li>
              <ShieldCheck size={24} aria-hidden />
              <div><strong>FDA-licensed importer</strong><span>LTO <em className="cro2-proof-nowrap">CFRR-RIVA-FI-1669496</em></span></div>
            </li>
            <li>
              <Zap size={24} aria-hidden />
              <div><strong>Feel it in 2 weeks</strong><span>with daily use</span></div>
            </li>
          </ul>
          </div>
        </section>

        {/* Mobile only: "Tell me about" tab box (Real Couples, Clinical Results, How To Use, Why Desire) right under the trust strip */}
        <section className="cro2-tellme" aria-label="Tell me about Desire">
          <ClinicalProofBox variant={variant} />
        </section>

        {/* ── 1. Proof first: real stories, then real couples on video ── */}
        <section className="real-stories-section" style={{ position: "relative", isolation: "isolate" }}>
          <FloatingFlakes seed={83} count={18} edges behind />
          <div className="stories-header">
            <div className="stories-eyebrow">
              <span className="dot" />
              Real Stories
            </div>
            <h2 className="stories-headline">
              Their story could be <em>yours next.</em>
            </h2>
            <p className="stories-sub">
              Filipino couples share what changed once Desire became part of their daily routine.
            </p>
          </div>
          <div className="cro2-stories-carousel">
          <button type="button" className="cro2-stories-arrow is-prev" aria-label="Previous story" onClick={() => stepStories(-1)}>
            <ChevronLeft size={22} strokeWidth={2.5} aria-hidden />
          </button>
          <button type="button" className="cro2-stories-arrow is-next" aria-label="Next story" onClick={() => stepStories(1)}>
            <ChevronRight size={22} strokeWidth={2.5} aria-hidden />
          </button>
          <div className="stories-grid" ref={storiesRef}>
            {[
              {
                img: "https://desirephilippines.b-cdn.net/Shop%20Page/4th%20-%20Real%20Stories%20Section/story-1.webp",
                rating: "4.8",
                variant: "For Couple",
                headline: <>"Parang bago kaming <em>mag-jowa ulit.</em>"</>,
                quote: <>"Matagal na po kaming kasal at totoo talaga na <em>unti-unti nawawala yung init</em>. Nung nagsimula kaming uminom ng Desire, <em>bumalik po yung lambingan namin</em>. Mas ganado siya!"</>,
                author: "Lonz & Jesusa",
                meta: "Married 27 years",
                alt: "Lonz and Jesusa, married 27 years",
              },
              {
                img: "https://desirephilippines.b-cdn.net/Shop%20Page/4th%20-%20Real%20Stories%20Section/story-2.webp",
                rating: "4.8",
                variant: "For Couple",
                headline: <>"Age is just a number. <em>Desire proved that.</em>"</>,
                quote: <>"We're both in our 60s and people assume na wala na yun. But Desire gave us that <em>extra boost</em>. Mas may energy si Eddie, mas magaan ang pakiramdam ko. We hold hands again. <em>Parang bumalik yung kilig.</em>"</>,
                author: "Rick & Bridge",
                meta: "Both in their 60s",
                alt: "Rick and Bridge, both in their 60s",
              },
              {
                img: "https://desirephilippines.b-cdn.net/Shop%20Page/4th%20-%20Real%20Stories%20Section/ChatGPT.webp",
                rating: "4.8",
                variant: "For Couple",
                headline: <>"He made me feel <em>beautiful again.</em>"</>,
                quote: <>"After having kids, hindi na ako comfortable sa katawan ko. Naa-affect yung intimacy namin. Nung nag-start ako ng Desire, nagbago yung feeling ko. <em>Mas may confidence.</em>"</>,
                author: "Anna & Vic",
                meta: "Married 12 years",
                alt: "Randy and Marilene, married 12 years",
              },
              {
                img: "https://desirephilippines.b-cdn.net/Shop%20Page/4th%20-%20Real%20Stories%20Section/ChatGPT%20(1).webp",
                rating: "4.8",
                variant: "For Couple",
                headline: <>"Sobrang sulit. <em>Worth every peso.</em>"</>,
                quote: <>"Six months kami ni Mark na nag-uumpisang mawalan ng spark dahil sa stress sa work. Nung sinubukan namin ang Desire, <em>parang honeymoon ulit</em>. Mas malambing, mas masaya, mas konektado kami pareho."</>,
                author: "Mark & Liza",
                meta: "Married 8 years",
                alt: "Mark and Liza, married 8 years",
              },
            ].map((s, i) => (
              <article key={i} className="story-card">
                <div className="story-photo">
                  <span className="rating-pill">{s.rating}</span>
                  <span className="variant-tag story-variant-tag">{s.variant}</span>
                  <img src={s.img} alt={s.alt} loading="lazy" width={800} height={1000} />
                  <div className="photo-overlay">
                    <div className="photo-headline">{s.headline}</div>
                  </div>
                </div>
                <div className="story-content">
                  <span className="quote-mark">“</span>
                  <p className="quote-text">{s.quote}</p>
                  <div className="author-block">
                    <p className="author-name">{s.author}</p>
                    <p className="author-meta">{s.meta}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>
          <p className="cro2-swipe-hint" aria-hidden>Swipe to see more →</p>
        </section>

        {/* Video Testimonials, on the dark background */}
        <div className="pain-curved-divider cro2-vtestim-divider" aria-hidden="true" style={{ overflow: "visible" }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,0 L0,40 Q720,120 1440,40 L1440,0 L1440,80 L0,80 Z" fill="#000000" />
          </svg>
        </div>
        <section className="pdp-vtestim cro2-vtestim-dark" style={{ position: "relative", isolation: "isolate" }}>
          <FloatingFlakes seed={127} count={14} edges behind />
          <div className="cro2-vtestim-layout">
          <div className="cro2-vtestim-intro">
            <div className="cro2-eyebrow cro2-eyebrow--dark"><span className="dot" aria-hidden />Watch their stories</div>
            <h2 className="pdp-vtestim-title cro2-h2">They said it better <em>than we ever could.</em></h2>
            <p className="cro2-vtestim-sub">Real Desire customers sharing their experience in their own words.</p>
            <p className="cro2-vtestim-tip"><span className="cro2-tip-desktop">Tap a video to turn on the sound.</span><span className="cro2-tip-mobile">Tap a video to watch it with sound.</span></p>
          </div>
          <div className="pdp-vtestim-grid">
            {[
              {
                src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20Aliyah%20Testimonial%20UGC-2.mp4",
                name: "Aliyah (23 years old)",
              },
              {
                src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20Shorts%203.mp4",
                name: "John and Maureen (3 years Together)",
              },
              {
                src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%200502(1).mp4",
                name: "Roy and Angela (6 years Together)",
              },
              {
                src: "https://desirephilippines.b-cdn.net/Shop%20Page/CRO%20Section/Videos/10MB%20-%20task%203%20edit%203-2%20(1).mp4",
                name: "Angelo (33 years old)",
              },
            ].map((v, i) => (
              <div key={i} className="pdp-vtestim-card">
                <div className="pdp-vtestim-media">
                  <video
                    src={v.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="pdp-vtestim-video"
                    onClick={(e) => {
                      const target = e.currentTarget;
                      if (window.matchMedia("(max-width: 768px)").matches) {
                        document.querySelectorAll<HTMLVideoElement>("video.pdp-vtestim-video").forEach((vid) => { vid.muted = true; });
                        setVidModal({ src: v.src, name: v.name });
                        return;
                      }
                      const shouldUnmute = target.muted;
                      document
                        .querySelectorAll<HTMLVideoElement>("video.pdp-vtestim-video")
                        .forEach((vid) => {
                          if (vid !== target) vid.muted = true;
                        });
                      target.muted = !shouldUnmute ? true : false;
                      if (shouldUnmute) {
                        target.muted = false;
                        target.currentTime = 0;
                        void target.play();
                      }
                    }}
                    style={{ cursor: "pointer" }}
                  />
                  <span className="pdp-vtestim-logo">D∃</span>
                  <span className="cro2-vtestim-play" aria-hidden><Play size={14} fill="currentColor" strokeWidth={0} /></span>
                  <p className="pdp-vtestim-name">{v.name}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
          <p className="cro2-swipe-hint" aria-hidden>Swipe to see more →</p>
          <div className="pain-dark-curve" aria-hidden="true" />
        </section>

        {/* Reviews grid, right under the video testimonials */}
        <section id="reviews" className="reviews-section" style={{ position: "relative", isolation: "isolate" }}>
          <FloatingFlakes seed={71} count={16} behind />
          <div className="cro2-section-head">
            <div className="cro2-eyebrow"><span className="dot" aria-hidden />What couples are saying</div>
            <h2 className="cro2-h2">Loved by <em>16,225 customers</em></h2>
            <p className="cro2-section-sub">Husbands, wives and couples who take Desire every day, in their own words.</p>
          </div>
          <div className="cro2-stories-carousel cro2-reviews-carousel">
          <button type="button" className="cro2-stories-arrow is-prev" aria-label="Previous review" onClick={() => stepStories(-1, reviewsRef.current)}>
            <ChevronLeft size={22} strokeWidth={2.5} aria-hidden />
          </button>
          <button type="button" className="cro2-stories-arrow is-next" aria-label="Next review" onClick={() => stepStories(1, reviewsRef.current)}>
            <ChevronRight size={22} strokeWidth={2.5} aria-hidden />
          </button>
          <div className="reviews-grid" aria-label="Customer reviews" ref={reviewsRef}>
            {REVIEWS.map((r, i) => (
              <article key={i} className="review-card" data-review-index={i}>
                <div className="review-top">
                  <span className="rating-pill">{r.rating}</span>
                  <span className="variant-tag">{r.variant}</span>
                </div>
                <p className="review-quote">
                  {r.quote.map((part, j) =>
                    part.em ? <em key={j}>{part.text}</em> : <span key={j}>{part.text}</span>,
                  )}
                </p>
                <div className="review-divider" />
                <p className="review-author">{r.author}</p>
              </article>
            ))}
          </div>
          </div>
        </section>
        {/* ── 2. Problem: they pick what they feel, we answer it ── */}
        <PickYourStruggleSection variant={variant} countdown={saleEnded ? null : saleCountdown} onClaim={scrollToBuy} />

        {/* ── 3. Solution: how it works and why it is different ── */}
        <SystemsSection initialVariant={variant === "her" ? "her" : "him"} />
        {/* ── 4. Backed by science: clinical stats + certifications (takes the dark background slot) ── */}
        <ScienceProofSection countdown={saleEnded ? null : saleCountdown} onClick={scrollToBuy} variant={variant} />

        {/* Brand Values: "Our promise to you" (now on the white background) */}
        <section className="brand-values-section">
          <div className="brand-values-bridge">
            <span className="bridge-dot" aria-hidden="true" />
            Why couples choose Desire
          </div>
          <div className="brand-values-content">
            <div className="bv-header">
              <div className="bv-eyebrow">
                <span className="dot" aria-hidden="true" />
                Our promise to you
              </div>
              <h2 className="bv-headline">
                We made Desire the way <em>we'd want it for ourselves.</em>
              </h2>
              <p
                className="bv-sub"
                dangerouslySetInnerHTML={{
                  __html:
                    "<em>Plant-based ingredients</em>, third-party tested, and made in FDA-approved facilities. Because what you put in your body matters.",
                }}
              />
            </div>

            <div className="bv-grid">
              {[
                {
                  id: 1,
                  icon: Sun,
                  title: "A daily <em>ritual</em>",
                  description:
                    "Tasty chocolate gummies made for long-term vitality, not one-night fixes.",
                },
                {
                  id: 2,
                  icon: Heart,
                  title: "Feel <em>desired again</em>",
                  description:
                    "Rebuild your confidence, mood, and natural closeness, the way it used to feel.",
                },
                {
                  id: 3,
                  icon: Award,
                  title: "Calm, <em>balanced you</em>",
                  description:
                    "Hormonal support that helps you <em>reconnect emotionally</em> with your partner.",
                },
                {
                  id: 4,
                  icon: Shield,
                  title: "Gentle, <em>every day</em>",
                  description:
                    "Plant-based and sugar-free, made in <em>FDA-approved facilities</em>. On medication? Check with your doctor first.",
                },
              ].map((value, idx) => {
                const Icon = value.icon;
                return (
                  <article className="bv-card" key={value.id}>
                    <div className="bv-num">{String(idx + 1).padStart(2, "0")}</div>
                    <div className="bv-icon">
                      <Icon size={26} aria-hidden="true" />
                    </div>
                    <h3
                      className="bv-title"
                      dangerouslySetInnerHTML={{ __html: value.title }}
                    />
                    <p
                      className="bv-desc"
                      dangerouslySetInnerHTML={{ __html: value.description }}
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 5. Desire vs the usual pills ── */}
        {/* Comparison Table */}
        <section className="comparison-section" style={{ position: "relative", isolation: "isolate" }}>
          <FloatingFlakes seed={109} count={18} edges behind />
          <div className="comparison-header">
            <div className="comparison-eyebrow">
              <span className="dot" aria-hidden="true"></span>
              Desire vs. the usual pills
            </div>
            <h2 className="comparison-headline">
              Why settle for a pill <em>when there's Desire?</em>
            </h2>
            <p className="comparison-sub">
              Here's how Desire compares to the usual enhancer pills.
            </p>
          </div>

          <div className="comparison-wrap">
            <div className={`comparison-table${compOpen ? " is-open" : ""}`} role="table" aria-label="Desire vs traditional pill enhancers comparison">
              <div className="comparison-thead" role="row">
                <div className="comp-th desire" role="columnheader" style={{ position: "relative", overflow: "visible" }}>
                  <div className="comp-th-eyebrow">Recommended</div>
                  <div className="comp-th-name">Desire <em>for Couples</em></div>
                  <div className="comp-th-tag">Daily Wellness</div>
                </div>
                <div className="comp-th others" role="columnheader" style={{ position: "relative", overflow: "visible" }}>
                  <div className="comp-th-eyebrow">Traditional</div>
                  <div className="comp-th-name">Leading Pill Enhancer</div>
                  <div className="comp-th-tag">Quick Fix</div>
                </div>
              </div>

              {[
                { id: 1, desire: "Plant-based, natural ingredients", others: "Synthetic chemicals" },
                { id: 2, desire: "Chocolate-flavored gummies", others: "Hard pills, bitter taste" },
                { id: 3, desire: "Sugar-free, sweetened with Stevia", others: "Often contains sugar or fillers" },
                { id: 4, desire: "Gentle, plant-based formula", others: "Can cause headaches, dizziness, palpitations" },
                { id: 5, desire: "Made for daily use", others: "May not suit heart or BP medications" },
                { id: 6, desire: "NSF Certified for Sport & Dietary Supplements", others: "No third-party certification" },
                { id: 7, desire: "Separate formulations for Him & Her", others: "One generic formula, usually men only" },
                { id: 8, desire: "Supports mood, stress relief, and closeness", others: "Focuses only on physical performance" },
                { id: 9, desire: "Daily wellness for long-term balance", others: "One-time quick fix, temporary effect" },
              ].map((row, i) => (
                <div className={`comp-row${i >= 4 ? " cro2-comp-more" : ""}`} role="row" key={row.id}>
                  <div className="comp-cell desire" role="cell">
                    <span className="comp-icon check" aria-hidden="true">✓</span>
                    <span>{row.desire}</span>
                  </div>
                  <div className="comp-cell others" role="cell">
                    <span className="comp-icon x" aria-hidden="true">×</span>
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="cro2-comp-toggle"
              aria-expanded={compOpen}
              onClick={() => setCompOpen((o) => !o)}
            >
              {compOpen ? "Show less" : "View all 9 differences"}
              <ChevronDown size={18} strokeWidth={2.5} aria-hidden className={compOpen ? "is-up" : ""} />
            </button>
          </div>
        </section>


        {/* How to use + 90-day challenge, right before the FAQ */}
        <HowToUseSection />

        {/* Our commitment to you, before the FAQ */}
        <CommitmentSection />

        {/* ── 7. Objections ── */}
        {/* FAQ, its own section near the end */}
        <section className="cro2-faq-section" aria-labelledby="cro2-faq-heading">
          <div className="cro2-faq-card">
            <FaqPanel />
          </div>
        </section>

        {/* ── 8. Final offer ── */}
        <section className="cro2-final" aria-labelledby="cro2-final-title">
          <div className="cro2-final-inner">
            <div className="cro2-final-copy">
              <div className="cro2-final-brand">
                <img src="https://desirephilippines.b-cdn.net/logo/white%20logo.webp" alt="DESIRE" width={150} height={35} loading="lazy" decoding="async" />
                <span>For him &amp; for her</span>
              </div>
              <h2 id="cro2-final-title" className="cro2-final-title">
                Start your 30 days.<br />
                <em>Rediscover each other.</em>
              </h2>
              <p className="cro2-final-sub">
                Take Desire daily, follow the guide, and give your body the full 30 days to feel the difference, together.
              </p>
              <ul className="cro2-final-benefits">
                <li><span><Zap size={26} aria-hidden /></span>More<br />drive</li>
                <li><span><BatteryMedium size={26} aria-hidden /></span>Sustained<br />energy</li>
                <li><span><Heart size={26} aria-hidden /></span>A closer<br />connection</li>
              </ul>
              <a href="#buy" className="cro2-final-btn" onClick={scrollToBuy}>
                Try Desire Today <ArrowRight size={22} aria-hidden />
              </a>
              {!saleEnded && saleCountdown && (
                <p className="cro2-final-timer">
                  12.12 Christmas Sale ends in <strong>{saleCountdown}</strong>
                </p>
              )}
            </div>
            <FinalJarsOrbit him={BOTTLE_HIM} her={BOTTLE_HER} />
          </div>
        </section>
      </main>

      <Footer cro2={{ onCtaClick: scrollToBuy }} />

      {/* Floating Messenger chat: pill with text on desktop, round icon on phones */}
      <a className="cro2-chat-fab" href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" aria-label="Questions? Chat with us on Messenger">
        <svg className="cro2-chat-fab-icon" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.98-.87a.8.8 0 0 1 .53-.04c.91.25 1.88.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z"/></svg>
        <span className="cro2-chat-fab-text">Questions? Chat with us</span>
      </a>

      {/* Mobile sticky checkout bar */}
      <div className="pdp-mobile-sticky cro2-sticky" role="region" aria-label="Quick checkout">
        {!saleEnded && saleCountdown && (
          <p className="cro2-sticky-sale">
            <Clock aria-hidden /> 12.12 Sale ends in <strong>{saleCountdown}</strong>
          </p>
        )}
        <div className="cro2-sticky-row">
          <div className="cro2-sticky-info">
            <span className="cro2-sticky-title">
              {variant === "couple" ? `Couple ${bundle.tierLabel}` : bundle.name} <span aria-hidden>•</span> {bundle.supply}
            </span>
            <span className="cro2-sticky-price">
              <strong>₱{bundle.price.toLocaleString()}</strong>
              <s>₱{bundle.original.toLocaleString()}</s>
            </span>
          </div>
          <button type="button" className="cro2-sticky-btn" onClick={handleCheckout} aria-label="Check out">
            Checkout <ArrowRight aria-hidden />
          </button>
        </div>
      </div>

      {upsellOpen && coupleUpgrade && (() => {
        const next = BUNDLES_COUPLE[bundle.id];
        const addPrice = next.price - bundle.price;
        const regular = BUNDLES_COUPLE[0].price;
        const newBooks = FREEBIES.filter((fb) => fb.unlockCouple > bundle.id && fb.unlockCouple <= next.id);
        const days = parseInt(next.supply, 10);
        return (
          <div className="cro2-addon" role="dialog" aria-modal="true" aria-labelledby="cro2-addon-title" onClick={() => setUpsellOpen(false)}>
            <div className="cro2-addon-panel" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="cro2-addon-close" aria-label="Close" onClick={() => setUpsellOpen(false)}>×</button>
              <p className="cro2-addon-eyebrow"><span>Wait, before you check out</span></p>
              <h3 id="cro2-addon-title" className="cro2-addon-title">Make it <em>{days} days</em> for both of you?</h3>
              <div className="cro2-addon-card">
                <span className={`cro2-addon-jars n-${1}`} aria-hidden>
                  {[...Array(1).fill(BOTTLE_HIM), ...Array(1).fill(BOTTLE_HER)].map((src, i) => <img key={i} src={src} alt="" width={80} height={80} />)}
                </span>
                <div className="cro2-addon-card-body">
                  <p className="cro2-addon-card-text">Add <strong>one more set</strong> (1 Him + 1 Her) to the same parcel for just</p>
                  <div className="cro2-addon-prices">
                    <span className="cro2-addon-price">₱{addPrice.toLocaleString()}</span>
                    <span className="cro2-addon-reg">Regular <s>₱{regular.toLocaleString()}</s></span>
                  </div>
                  {regular > addPrice && <span className="cro2-addon-save">Save ₱{(regular - addPrice).toLocaleString()}</span>}
                  <ul className="cro2-addon-perks">
                    <li><Truck aria-hidden /> No extra shipping</li>
                    <li><Wallet aria-hidden /> One COD</li>
                  </ul>
                </div>
              </div>
              {newBooks.length > 0 && (
                <div className="cro2-addon-unlock">
                  <p className="cro2-addon-unlock-title"><span><Gift aria-hidden /> Add it and also get, free!</span></p>
                  <div className="cro2-addon-unlock-items">
                    {newBooks.map((fb) => (
                      <figure key={fb.id} className="cro2-addon-unlock-item">
                        <img src={fb.img} alt="" width={52} height={74} />
                        <figcaption>{fb.title}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <p className="cro2-addon-unlock-sum">
                    <strong>{newBooks.length} more e-books</strong>, so you get all {FREEBIES.length}.
                  </p>
                </div>
              )}
              <button type="button" className="cro2-addon-yes" onClick={() => checkoutWith(next, "couple")}>
                Yes, add another set · ₱{addPrice.toLocaleString()} <ArrowRight aria-hidden />
              </button>
              <button type="button" className="cro2-addon-no" onClick={() => checkoutWith(bundle)}>
                No thanks, continue with my order
              </button>
            </div>
          </div>
        );
      })()}

      {upsellOpen && upsellSets > 0 && (() => {
        const other = variant === "her" ? "him" : "her";
        const otherName = other === "her" ? "Desire for Her" : "Desire for Men";
        const sets = BUNDLES_COUPLE[upsellSets - 1];
        const otherRegular = BUNDLES_HIM[upsellSets - 1].price;
        const addPrice = sets.price - bundle.price;
        const days = (supply: string) => `${parseInt(supply, 10)} days`;
        const giftUpgrade = !hasGiftBox(variant, bundle.id);
        // E-books this order doesn't have yet but the couple set unlocks.
        const newBooks = FREEBIES.filter((fb) => bundle.id < fb.unlockHim && sets.id >= fb.unlockCouple);
        return (
          <div className="cro2-addon" role="dialog" aria-modal="true" aria-labelledby="cro2-addon-title" onClick={() => setUpsellOpen(false)}>
            <div className="cro2-addon-panel" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="cro2-addon-close" aria-label="Close" onClick={() => setUpsellOpen(false)}>×</button>
              <p className="cro2-addon-eyebrow"><span>Wait, before you check out</span></p>
              <h3 id="cro2-addon-title" className="cro2-addon-title">Want {other === "her" ? "her" : "him"} to <em>feel it too?</em></h3>
              <div className="cro2-addon-card">
                {giftUpgrade ? (
                  <span className="cro2-addon-card-media">
                    <img src={other === "her" ? BOTTLE_HER : BOTTLE_HIM} alt="" width={140} height={140} />
                  </span>
                ) : (
                  <img src={other === "her" ? BOTTLE_HER : BOTTLE_HIM} alt="" width={140} height={140} />
                )}
                <div className="cro2-addon-card-body">
                  <p className="cro2-addon-card-text">Add <strong>{upsellSets > 1 ? `${upsellSets} ` : ""}{otherName}</strong> ({upsellSets} {upsellSets > 1 ? "bottles" : "bottle"}, {days(sets.supply)}) to the same parcel for just</p>
                  <div className="cro2-addon-prices">
                    <span className="cro2-addon-price">₱{addPrice.toLocaleString()}</span>
                    <span className="cro2-addon-reg">Regular <s>₱{otherRegular.toLocaleString()}</s></span>
                  </div>
                  {otherRegular > addPrice && <span className="cro2-addon-save">Save ₱{(otherRegular - addPrice).toLocaleString()}</span>}
                  <ul className="cro2-addon-perks">
                    <li><Truck aria-hidden /> No extra shipping</li>
                    <li><Wallet aria-hidden /> One COD</li>
                  </ul>
                </div>
              </div>
              {(newBooks.length > 0 || giftUpgrade) && (
                <div className="cro2-addon-unlock">
                  <p className="cro2-addon-unlock-title"><span><Gift aria-hidden /> Add it and also get, free!</span></p>
                  <div className="cro2-addon-unlock-items">
                    {newBooks.map((fb) => (
                      <figure key={fb.id} className="cro2-addon-unlock-item">
                        <img src={fb.img} alt="" width={52} height={74} />
                        <figcaption>{fb.title}</figcaption>
                      </figure>
                    ))}
                    {giftUpgrade && (
                      <figure className="cro2-addon-unlock-item is-box">
                        <img src={GIFT_BOX_IMG} alt="" width={84} height={74} />
                        <figcaption>DESIRE gift box</figcaption>
                      </figure>
                    )}
                  </div>
                  <p className="cro2-addon-unlock-sum">
                    {newBooks.length > 0 && <><strong>{newBooks.length} {bundle.id > 1 ? "more " : ""}e-books</strong>{giftUpgrade ? " + " : ""}</>}
                    {giftUpgrade && <strong>the DESIRE gift box</strong>}
                    {newBooks.length > 0 && FREEBIES.every((fb) => sets.id >= fb.unlockCouple) && <>, so you get all {FREEBIES.length}</>}.
                  </p>
                </div>
              )}
              <button type="button" className="cro2-addon-yes" onClick={() => checkoutWith(sets, "couple")}>
                Yes, add {upsellSets > 1 ? `${upsellSets} ` : ""}{otherName} · ₱{addPrice.toLocaleString()} <ArrowRight aria-hidden />
              </button>
              {/* Same order as the Yes button (the matching Couple bundle), shown as a bundle card. */}
              <p className="cro2-addon-or">or, for the best bonding</p>
              <button type="button" className="cro2-addon-best" onClick={() => checkoutWith(sets, "couple")}>
                <span className={`cro2-addon-jars n-${sets.id}`} aria-hidden>
                  {[...Array(sets.id).fill(BOTTLE_HIM), ...Array(sets.id).fill(BOTTLE_HER)].map((src, i) => <img key={i} src={src} alt="" width={80} height={80} />)}
                </span>
                <span className="cro2-addon-best-body">
                  <span className="cro2-addon-best-kicker">Make it a Couple Set:</span>
                  <strong>{sets.id} Him + {sets.id} Her</strong>
                  <span className="cro2-addon-best-meta">₱{sets.price.toLocaleString()} · {days(sets.supply)} for both of you · {FREEBIES.filter((fb) => sets.id >= fb.unlockCouple).length} free e-books · gift box</span>
                </span>
                <ArrowRight className="cro2-addon-best-arrow" aria-hidden />
              </button>
              <button type="button" className="cro2-addon-no" onClick={() => checkoutWith(bundle)}>
                No thanks, continue with my order
              </button>
            </div>
          </div>
        );
      })()}

      {vidModal && (
        <div className="cro2-vmodal" role="dialog" aria-modal="true" aria-label={vidModal.name} onClick={() => setVidModal(null)}>
          <button type="button" className="cro2-vmodal-close" aria-label="Close" onClick={(e) => { e.stopPropagation(); setVidModal(null); }}>×</button>
          <figure className="cro2-vmodal-fig" onClick={(e) => e.stopPropagation()}>
            <video key={vidModal.src} src={vidModal.src} autoPlay playsInline controls loop className="cro2-vmodal-video" />
            <figcaption className="cro2-vmodal-name">{vidModal.name}</figcaption>
          </figure>
        </div>
      )}

      {zoomedFreebie && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedFreebie.title}
          onClick={() => setZoomedFreebie(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0,0,0,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            cursor: "zoom-out",
          }}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setZoomedFreebie(null); }}
            aria-label="Close"
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
              fontSize: 24,
              lineHeight: 1,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            style={{ margin: 0, maxWidth: "100%", maxHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}
          >
            <img
              src={zoomedFreebie.img}
              alt={zoomedFreebie.title}
              style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 8, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
            />
            <figcaption style={{ color: "#fff", fontSize: 14, textAlign: "center", opacity: 0.85 }}>
              {zoomedFreebie.title}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

type SystemCard = {
  id: number;
  name: string;
  icon: LucideIcon;
  description: string;
  ingredients: string[];
};

const SYSTEMS_HIM: SystemCard[] = [
  {
    id: 1,
    name: "Hypothalamus",
    icon: Brain,
    description:
      "The hormone control center. Sets the foundation for <em>healthy testosterone production</em> and sexual interest.",
    ingredients: ["Tongkat Ali", "Tribulus"],
  },
  {
    id: 2,
    name: "Limbic System",
    icon: Heart,
    description:
      "Where emotional connection lives. Strengthens <em>intimacy and bonding</em> with your partner.",
    ingredients: ["Korean Ginseng", "Zinc"],
  },
  {
    id: 3,
    name: "Cerebral Cortex",
    icon: Zap,
    description:
      "Where fantasies and conscious desire happen. <em>Mental arousal starts here</em>.",
    ingredients: ["L-Arginine", "Maca Root", "Panax Ginseng"],
  },
  {
    id: 4,
    name: "Spinal Cord",
    icon: Activity,
    description:
      "Carries signals between brain and body. <em>Nerve responsiveness</em> supports physical response.",
    ingredients: ["Zinc", "Tribulus"],
  },
  {
    id: 5,
    name: "Blood Flow",
    icon: Droplet,
    description:
      "<em>Healthy circulation</em> supports stamina and physical response. The engine of intimacy.",
    ingredients: ["L-Arginine", "Tongkat Ali"],
  },
  {
    id: 6,
    name: "Testosterone",
    icon: Flame,
    description:
      "The fuel of male vitality. Optimal levels support <em>drive, energy, and confidence</em>.",
    ingredients: ["Tongkat Ali", "Maca Root", "Tribulus"],
  },
];

const SYSTEMS_HER: SystemCard[] = [
  {
    id: 1,
    name: "Hypothalamus",
    icon: Brain,
    description:
      "The hormone control center. Sets the foundation for <em>balanced cycles</em> and natural intimacy.",
    ingredients: ["Ashwagandha", "Chaste Berry"],
  },
  {
    id: 2,
    name: "Limbic System",
    icon: Heart,
    description:
      "Where emotional connection lives. Strengthens <em>intimacy and bonding</em> with your partner.",
    ingredients: ["Ashwagandha", "Zinc"],
  },
  {
    id: 3,
    name: "Cerebral Cortex",
    icon: Zap,
    description:
      "Where fantasies and conscious desire happen. <em>Mental arousal starts here</em>.",
    ingredients: ["Red Maca", "Dong Quai"],
  },
  {
    id: 4,
    name: "Nervous System",
    icon: Activity,
    description:
      "Carries signals throughout the body. <em>Healthy sensitivity</em> supports physical response.",
    ingredients: ["Zinc", "Lactobacillus"],
  },
  {
    id: 5,
    name: "Circulation",
    icon: Droplet,
    description:
      "<em>Healthy blood flow</em> supports stamina and physical response. The engine of intimacy.",
    ingredients: ["Red Maca", "Dong Quai"],
  },
  {
    id: 6,
    name: "Hormonal Balance",
    icon: Flame,
    description:
      "The foundation of female vitality. <em>Balanced hormones</em> support cycles, mood, and intimacy.",
    ingredients: ["Chaste Berry", "Dong Quai", "Ashwagandha"],
  },
];

const HERO_HIM = {
  title: "Made for the way <em>a man's body works.</em>",
  text: "Desire For Him supports every step of intimacy, from the <em>first spark of desire in your brain</em> to the physical response. Each ingredient is chosen for a specific system.",
};

const HERO_HER = {
  title: "Made for the way <em>a woman's body works.</em>",
  text: "Desire For Her supports every step of intimacy, from <em>hormonal balance to emotional connection</em>. Each ingredient is chosen for a specific system.",
};

function SystemsSection({ initialVariant = "him" }: { initialVariant?: "him" | "her" }) {
  const [variant, setVariant] = useState<"him" | "her">(initialVariant);
  useEffect(() => setVariant(initialVariant), [initialVariant]);
  const systems = variant === "him" ? SYSTEMS_HIM : SYSTEMS_HER;
  const hero = variant === "him" ? HERO_HIM : HERO_HER;

  return (
    <section id="how" className="systems-section cro2-sys" style={{ position: "relative", isolation: "isolate" }}>
      <FloatingFlakes seed={97} count={22} edges behind />
      <div className="cro2-section-head">
        <p className="cro2-sys-eyebrow">How it works</p>
        <h2 className="cro2-h2">Six systems. <em>One complete formula.</em></h2>
        <p className="cro2-sys-sub">Intimacy isn't only physical. It starts in your mind, travels through your nerves and blood flow, and runs on your hormones. Desire supports every step.</p>
      </div>

      <div className="cro2-sys-layout">
        <aside className="cro2-sys-intro">
          <div className="cro2-sys-toggle" role="tablist" aria-label="Choose formula">
            {(["him", "her"] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={variant === v}
                className={variant === v ? "is-active" : ""}
                onClick={() => setVariant(v)}
              >
                For {v === "him" ? "Him" : "Her"}
              </button>
            ))}
          </div>
          <span className="cro2-sys-kicker">Whole-body support</span>
          <h3 className="cro2-sys-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
          <p className="cro2-sys-text">Each of the 8 ingredients has one job: to support a specific part of intimacy, from desire and mood to stamina and connection.</p>
          <div className="cro2-sys-jar" aria-hidden>
            <img src={variant === "her" ? BOTTLE_HER : BOTTLE_HIM} alt="" width={200} height={200} loading="lazy" decoding="async" />
          </div>
          <div className="cro2-sys-stats">
            <div><strong>6</strong><span>Body systems</span></div>
            <div><strong>8</strong><span>Key ingredients</span></div>
          </div>
        </aside>

        <div className="cro2-sys-grid">
          {systems.map((s, idx) => {
            const Icon = s.icon;
            return (
              <article className="cro2-sys-card" key={`${variant}-${s.id}`} style={{ "--i": idx } as React.CSSProperties}>
                <div className="cro2-sys-card-head">
                  <span className="cro2-sys-card-icon"><Icon size={22} aria-hidden /></span>
                  <h4 className="cro2-sys-card-name">{s.name}</h4>
                  <span className="cro2-sys-card-num">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <p className="cro2-sys-card-desc" dangerouslySetInnerHTML={{ __html: s.description }} />
              </article>
            );
          })}
        </div>
      </div>
      <p className="cro2-swipe-hint" aria-hidden>Swipe to see more →</p>
    </section>
  );
}

const SILENT_STRUGGLES = [
  {
    key: "stress",
    label: "Stress & Disconnection",
    desc: "Daily stress builds walls between you. Long workdays, exhaustion, and constant distractions leave little room for closeness.",
    body: "Modern life drains us. Work stress, parenting burnout, hormonal imbalance, it all kills intimacy. You stop touching. Stop talking. Stop wanting.",
    help: "Desire's plant-based formula helps reduce cortisol (stress hormone), balance mood, and restore natural energy, so you can feel like you again. Not exhausted. Not numb. Just… alive.",
    image: silentStress,
    alt: "Stress and disconnection",
  },
  {
    key: "hormonal",
    label: "Hormonal Imbalance",
    desc: "When hormones are off, desire fades. Mood swings, fatigue, and low libido aren't your fault, they're chemistry.",
    body: "Cortisol up, testosterone and estrogen down. Your body literally can't feel desire when its hormones are out of sync, no matter how much you love your partner.",
    help: "Desire's adaptogens (Maca, Ashwagandha, Tribulus) gently rebalance hormones the natural way. Drive returns. Mood lifts. Connection comes back, without synthetic chemicals.",
    image: silentHormonal,
    alt: "Hormonal imbalance",
  },
  {
    key: "unsafe",
    label: 'Unsafe "Solutions"',
    desc: "Hard pills, synthetic chemicals, and unregulated supplements bring side effects, headaches, and dangerous risks.",
    body: "Most enhancers in the market are synthetic, designed for one-night fixes. They can cause headaches, dizziness, and palpitations, and may not mix well with heart and BP medications.",
    help: "Desire is plant-based, sugar-free, and NSF-certified. No harsh chemicals. No crash. Just gentle, daily wellness made for long-term use, for both Him and Her.",
    image: silentUnsafe,
    alt: "Unsafe supplement solutions",
  },
  {
    key: "spark",
    label: "Losing the spark",
    desc: "Routine, kids, work, life takes over. The passion that brought you together quietly slips away.",
    body: "It doesn't vanish overnight. It fades, one missed night, one tired evening, one distracted weekend at a time. Until you wake up wondering when you stopped feeling close.",
    help: "Desire reignites that spark from the inside out. Better mood, better energy, better blood flow, deeper emotional connection. The version of you that fell in love? Still there. Desire helps you find them again.",
    image: silentSpark,
    alt: "Losing the spark",
  },
];

type StruggleKey = (typeof SILENT_STRUGGLES)[number]["key"];

// The eight pain points. "problem" is written per pain point; the image and the
// "How Desire helps" copy come from the matching SILENT_STRUGGLES entry.
const PICK_IMG_BASE = "https://desirephilippines.b-cdn.net/Shop%20Page/Common%20Problems/";
const PAIN_PICKS: { key: string; label: string; icon: LucideIcon; root: StruggleKey; problem: string; img: string }[] = [
  {
    key: "mood",
    img: PICK_IMG_BASE + "Emotional%20Distance%20in%20Bed.webp",
    label: "Not in the mood lately",
    icon: Snail,
    root: "spark",
    problem: "By the end of the day you're running on empty, and intimacy keeps getting pushed to tomorrow.",
  },
  {
    key: "desire",
    img: PICK_IMG_BASE + "Back-to-Back%20in%20Bed.webp",
    label: "Loss of desire lately",
    icon: BatteryLow,
    root: "hormonal",
    problem: "You still love your partner, but your body just doesn't respond the way it used to.",
  },
  {
    key: "stress",
    img: PICK_IMG_BASE + "Comforting%20Through%20Stress.webp",
    label: "Stress & anxiety",
    icon: Frown,
    root: "stress",
    problem: "Work, bills and family take everything you have. By night, there's nothing left for each other.",
  },
  {
    key: "last",
    img: PICK_IMG_BASE + "After%20the%20Storm_%20A%20Tense%20Bedroom%20Moment.webp",
    label: "Can't last long",
    icon: Hourglass,
    root: "unsafe",
    problem: "It's over sooner than you both want, and the pressure builds every time.",
  },
  {
    key: "confidence",
    img: PICK_IMG_BASE + "Worried%20Couple%20in%20Warm%20Bedroom%20Light.webp",
    label: "Bedroom confidence",
    icon: Flame,
    root: "spark",
    problem: "Doubt shows up before you do, so intimacy starts to feel like a test instead of a connection.",
  },
  {
    key: "climax",
    img: PICK_IMG_BASE + "Tense%20Couple%20in%20Warm%20Bedroom%20Light.webp",
    label: "Difficulty reaching climax",
    icon: Sparkles,
    root: "spark",
    problem: "You're present and you're trying, but the finish keeps slipping away, and frustration builds.",
  },
  {
    key: "dryness",
    img: PICK_IMG_BASE + "Cinematic%20Bedroom%20Tension.webp",
    label: "Dryness",
    icon: Droplets,
    root: "hormonal",
    problem: "It's more common than you think, but discomfort makes you quietly avoid being close.",
  },
  {
    key: "menopause",
    img: PICK_IMG_BASE + "menopausal%20symptoms.webp",
    label: "Menopausal symptoms",
    icon: Thermometer,
    root: "hormonal",
    problem: "Hot flashes, poor sleep and mood swings push desire to the bottom of the list.",
  },
];

// Short "How Desire helps" points per root struggle, condensed from SILENT_STRUGGLES[].help.
const PICK_BENEFITS: Record<string, string[]> = {
  spark: ["Lifts your mood and daily energy", "Supports healthy blood flow", "Brings back emotional closeness"],
  hormonal: ["Made with Maca, Ashwagandha and Tribulus", "Gently rebalances hormones, naturally", "Helps your drive and mood come back"],
  stress: ["Helps lower cortisol, the stress hormone", "Keeps your mood steady", "Restores your natural energy"],
  unsafe: ["Plant-based and sugar-free", "NSF-certified, no harsh chemicals", "Gentle enough to take every day"],
};

function PickYourStruggleSection({
  variant,
  countdown,
  onClaim,
}: {
  variant: ProductVariant;
  countdown: string | null;
  onClaim: (e: { preventDefault: () => void }) => void;
}) {
  const [active, setActive] = useState(0);
  const tilesRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  // Slideshow: the choices advance on their own until the visitor picks one.
  // It runs only while the section is on screen and pauses on hover; reduced motion turns it off.
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setAuto(false); return; }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const advance = () => setActive((a) => (a + 1) % PAIN_PICKS.length);
  const pick = PAIN_PICKS[active];
  const benefits = PICK_BENEFITS[pick.root] ?? PICK_BENEFITS.spark;

  // On phones the tiles are one scrolling row that loops: the list is drawn three times
  // (the outer two copies only show on phones) and the active tile is always centred.
  // We move to the nearest copy of the active tile, then quietly jump back to the middle copy.
  const N = PAIN_PICKS.length;
  const viRef = useRef(N); // index of the centred tile among all 3N
  const firstCenter = useRef(true);
  const settleRef = useRef<number | undefined>(undefined);
  useEffect(() => {
    const row = tilesRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const center = (vi: number, behavior: ScrollBehavior) => {
      const tile = row.children[vi] as HTMLElement | undefined;
      if (tile) row.scrollTo({ left: tile.offsetLeft - (row.clientWidth - tile.offsetWidth) / 2, behavior });
    };
    const cur = viRef.current;
    const target = [active, active + N, active + 2 * N].reduce((best, c) =>
      Math.abs(c - cur) < Math.abs(best - cur) ? c : best, active + N);
    viRef.current = target;
    center(target, firstCenter.current ? "auto" : "smooth");
    firstCenter.current = false;
    window.clearTimeout(settleRef.current);
    if (target < N || target >= 2 * N) {
      settleRef.current = window.setTimeout(() => {
        viRef.current = active + N;
        center(active + N, "auto");
      }, 550);
    }
    return () => window.clearTimeout(settleRef.current);
  }, [active, N]);
  // Re-centre (no animation) once fonts/images settle and whenever the row changes size.
  useEffect(() => {
    const row = tilesRef.current;
    if (!row) return;
    const recenter = () => {
      if (row.scrollWidth <= row.clientWidth) return;
      const tile = row.children[viRef.current] as HTMLElement | undefined;
      if (tile) row.scrollTo({ left: tile.offsetLeft - (row.clientWidth - tile.offsetWidth) / 2 });
    };
    const ro = new ResizeObserver(recenter);
    ro.observe(row);
    Array.from(row.children).forEach((c) => ro.observe(c));
    const t = window.setTimeout(recenter, 300);
    void document.fonts?.ready.then(recenter);
    window.addEventListener('load', recenter);
    return () => { ro.disconnect(); window.clearTimeout(t); window.removeEventListener('load', recenter); };
  }, []);

  return (
    <section ref={sectionRef} className="pdp-silent cro2-silent cro2-pick" style={{ position: "relative", isolation: "isolate" }}>
      <FloatingFlakes seed={141} count={16} edges behind />
      <div className="cro2-eyebrow"><span className="dot" aria-hidden />You're not alone</div>
      <h2 className="pdp-silent-title cro2-h2">
        What's holding <em>your intimacy back?</em>
      </h2>
      <p className="cro2-pick-sub">Choose what you're feeling. We'll show you how Desire helps.</p>

      <div className="cro2-pick-layout">
        <div ref={tilesRef} className="cro2-pick-tiles" role="tablist" aria-label="Pick what you are going through"
          onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          {[0, 1, 2].flatMap((copy) => PAIN_PICKS.map((p, i) => {
            const PIcon = p.icon;
            const on = i === active;
            const real = copy === 1;
            return (
              <button
                key={`${copy}-${p.key}`}
                type="button"
                role={real ? "tab" : undefined}
                id={real ? `cro2-pick-tab-${p.key}` : undefined}
                aria-selected={real ? on : undefined}
                aria-controls={real ? "cro2-pick-card" : undefined}
                aria-hidden={real ? undefined : true}
                tabIndex={real ? undefined : -1}
                className={`cro2-pick-tile${on ? " is-active" : ""}${real ? "" : " is-dup"}`}
                onClick={() => { viRef.current = copy * N + i; setActive(i); setAuto(false); }}
              >
                <span className="cro2-pick-tile-icon"><PIcon size={20} aria-hidden /></span>
                <span className="cro2-pick-tile-label">{p.label}</span>
                {on && <span className="cro2-pick-tile-check" aria-hidden><Check size={12} strokeWidth={3.5} /></span>}
                {on && auto && (
                  <span
                    key={p.key}
                    className="cro2-pick-tile-progress"
                    aria-hidden
                    style={{ animationPlayState: inView && !hovering ? "running" : "paused" }}
                    onAnimationEnd={real ? advance : undefined}
                  />
                )}
              </button>
            );
          }))}
        </div>

        <div id="cro2-pick-card" role="tabpanel" aria-labelledby={`cro2-pick-tab-${pick.key}`} className="cro2-pick-card">
          <div className="cro2-pick-photo">
            {PAIN_PICKS.map((p, i) => (
              <img
                key={p.key}
                src={p.img}
                alt=""
                aria-hidden
                className={i === active ? "is-on" : ""}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                width={1672}
                height={941}
              />
            ))}
          </div>
          <div key={pick.key} className="cro2-pick-card-body">
            <span className="cro2-pick-kicker">{pick.label}</span>
            <p className="cro2-pick-line">{pick.problem}</p>
            <hr className="cro2-pick-divider" />
            <span className="cro2-pick-kicker cro2-pick-kicker--red">How Desire helps</span>
            <ul className="cro2-pick-benefits">
              {benefits.map((b) => (
                <li key={b}><span className="cro2-pick-check"><Check size={14} strokeWidth={3} aria-hidden /></span>{b}</li>
              ))}
            </ul>
          </div>
          <a href="#buy" className="cro2-pick-cta" onClick={onClaim}>
            Claim my 12.12 deal <ArrowRight size={18} aria-hidden />
          </a>
          <p className="cro2-pick-trust">
            <span><Truck size={15} aria-hidden /> Free shipping</span>
            <span><Package size={15} aria-hidden /> Cash on delivery</span>
            {countdown && <span><Clock size={15} aria-hidden /> Ends in <strong>{countdown}</strong></span>}
          </p>
        </div>
      </div>
    </section>
  );
}
