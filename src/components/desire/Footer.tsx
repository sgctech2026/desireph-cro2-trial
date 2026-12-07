import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Phone, Mail, Truck, Package, ArrowRight } from "lucide-react";
import { FooterAmbience } from "./christmas/FooterAmbience";

type FooterProps = {
  /** /cro2 only: tidier three-column layout whose CTA scrolls back to the buy box. */
  cro2?: { onCtaClick: (e: { preventDefault: () => void }) => void };
};

export function Footer({ cro2 }: FooterProps = {}) {
  if (cro2) return <Cro2Footer onCtaClick={cro2.onCtaClick} />;
  return (
    <footer className="desire-footer">
      <div className="footer-overlay" aria-hidden="true" />
      <FooterAmbience />

      <div className="footer-content">
        <div className="footer-grid">
          {/* LEFT */}
          <div>
            <a href="/" className="desire-logo relative">
              <img
                src="https://desirephilippines.b-cdn.net/logo/white%20logo.webp"
                alt="DESIRE"
                loading="lazy"
                decoding="async"
                width={120}
                height={28}
              />
              <svg aria-hidden viewBox="-10 -10 20 20" className="footer-logo-sparkle">
                <defs>
                  <linearGradient id="footer-sparkle-g" x1="0" y1="-1" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffe6b0" />
                    <stop offset="1" stopColor="#d9a24a" />
                  </linearGradient>
                </defs>
                <path d="M0 -10 Q1.2 -1.2 10 0 Q1.2 1.2 0 10 Q-1.2 1.2 -10 0 Q-1.2 -1.2 0 -10Z" fill="url(#footer-sparkle-g)" />
              </svg>
            </a>

            <p className="footer-story">
              You've read this far because something resonated. Maybe it's the
              memory of how things used to feel. Maybe it's the hope that they
              can feel that way again.
            </p>
            <p className="footer-story">
              They can. And it starts with one small step.
            </p>

            <p className="footer-follow-label">Follow Us</p>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/DesireGummiesPH"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social-icon"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/desire.philippines?fbclid=IwY2xjawRxfxNleHRuA2FlbQIxMABicmlkETFoaHF1R2pONXpPYnI0OTYyc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHkLhjznHT7p5FMPPMxp_WflaLOUavKK3fbpT4GGmEJ-iWOzOTu_hRF9u1rW9_aem_c2lGxlmBtMqN3v_U46Yxvw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-icon"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <h3 className="footer-contact-heading">Contact Us</h3>
            <p className="footer-contact-line">
              12th Floor Paragon Plaza Building
            </p>
            <p className="footer-contact-line">
              <a href="tel:09566222401" className="contact-link">
                0956-622-2401
              </a>
            </p>
            <p className="footer-contact-line">
              <a
                href="mailto:commitment.desire@gmail.com"
                className="contact-link"
              >
                commitment.desire@gmail.com
              </a>
            </p>
            <p className="footer-contact-line">Desire Philippines</p>

            <Link to="/products" preload="intent" className="footer-cta">
              Try Desire Today
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © 2026 Desire Philippines.</p>
          <div className="footer-legal">
            <a href="/privacy">Privacy policy</a>
            <a href="/terms-of-sale">Terms of sale</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const FB_URL = "https://www.facebook.com/DesireGummiesPH";
const IG_URL = "https://www.instagram.com/desire.philippines";

function Cro2Footer({ onCtaClick }: { onCtaClick: (e: { preventDefault: () => void }) => void }) {
  return (
    <footer className="desire-footer cro2-footer">
      <div className="footer-overlay" aria-hidden="true" />
      <FooterAmbience />

      <div className="footer-content">
        <div className="cro2-footer-grid">
          <div className="cro2-footer-brand">
            <a href="/" className="cro2-footer-logo">
              <img
                src="https://desirephilippines.b-cdn.net/logo/white%20logo.webp"
                alt="DESIRE"
                loading="lazy"
                decoding="async"
                width={120}
                height={28}
              />
            </a>
            <p className="cro2-footer-story">
              You've read this far because something resonated. Maybe it's the
              memory of how things used to feel. Maybe it's the hope that they
              can feel that way again.
            </p>
            <p className="cro2-footer-story cro2-footer-story-strong">
              They can. And it starts with one small step.
            </p>
            <div className="cro2-footer-social">
              <span>Follow us</span>
              <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-icon">
                <Facebook size={16} />
              </a>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-icon">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div className="cro2-footer-contact">
            <h3 className="cro2-footer-heading">Contact us</h3>
            <ul>
              <li><MapPin size={17} aria-hidden /><span>12th Floor Paragon Plaza Building</span></li>
              <li><Phone size={17} aria-hidden /><a href="tel:09566222401">0956-622-2401</a></li>
              <li><Mail size={17} aria-hidden /><a href="mailto:commitment.desire@gmail.com">commitment.desire@gmail.com</a></li>
            </ul>
          </div>

          <div className="cro2-footer-cta-card">
            <h3 className="cro2-footer-heading">Ready for your first step?</h3>
            <p>Start tonight with Desire. Discreet packaging, delivered to your door.</p>
            <a href="#buy" className="cro2-footer-cta" onClick={onCtaClick}>
              Try Desire Today <ArrowRight size={16} aria-hidden />
            </a>
            <div className="cro2-footer-perks">
              <span><Truck size={15} aria-hidden /> Free shipping</span>
              <span><Package size={15} aria-hidden /> Cash on delivery</span>
            </div>
          </div>
        </div>

        <div className="cro2-footer-bottom">
          <p>Copyright © 2026 Desire Philippines.</p>
          <div className="cro2-footer-certs">
            <img
              src="https://desirephilippines.b-cdn.net/HomePage%20V2/6th%20-%20The%20Science%20Behind/24.webp"
              alt="FDA, GMP, HALAL, ISO 9001 certifications"
              width={1344}
              height={274}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="cro2-footer-legal">
            <a href="/privacy">Privacy policy</a>
            <a href="/terms-of-sale">Terms of sale</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
