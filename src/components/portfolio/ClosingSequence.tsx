import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { SITE_IDENTITY } from "../../data/portfolioData";
import { ensureGsapRegistered } from "../../lib/gsapSetup";
import Magnetic from "./Magnetic";

const conversationIntents = [
  { label: "Engineering role", subject: "Engineering role inquiry" },
  { label: "Product collaboration", subject: "Product collaboration inquiry" },
  { label: "Software project", subject: "Software project inquiry" },
];
const mailAddress = `mailto:${SITE_IDENTITY.email}`;
const externalLink = { target: "_blank", rel: "noopener noreferrer" };

export function ClosingContact({ onResume }: { onResume: () => void }) {
  const [intent, setIntent] = useState(0);
  const [copied, setCopied] = useState(false);
  const handoffRef = useRef<HTMLDivElement>(null);
  const chosenIntent = conversationIntents[intent];

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const handoff = handoffRef.current;
    if (!handoff) return;
    const { gsap } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        handoff,
        { "--closing-progress": 0 },
        {
          "--closing-progress": 1,
          ease: "none",
          scrollTrigger: {
            trigger: handoff,
            start: "top 96%",
            end: "bottom 64%",
            scrub: true,
          },
        },
      );
    });
    return () => media.revert();
  }, []);

  return (
    <section id="contact" className="contact-section section-spacing">
      <div className="shell contact-shell">
        <div className="contact-topline">
          <p className="section-label">Contact</p>
          <span className="contact-availability">
            <span aria-hidden="true" />
            {SITE_IDENTITY.availability}
          </span>
        </div>
        <div className="contact-composition">
          <div className="contact-message">
            <h2 className="contact-headline">
              <span className="contact-line">
                <span>Have something</span>
              </span>
              <span className="contact-line">
                <span>worth building?</span>
              </span>
              <span className="contact-line">
                <em>Let's talk.</em>
              </span>
            </h2>
            <p>
              For engineering roles, product collaborations, or ambitious
              software ideas.
            </p>
          </div>
          <div className="conversation-panel">
            <div className="conversation-top">
              <Mail size={19} strokeWidth={1.5} aria-hidden="true" />
              <span>Start a conversation</span>
            </div>
            <h3>What are you reaching out about?</h3>
            <div
              className="conversation-intents"
              role="group"
              aria-label="Conversation topic"
            >
              {conversationIntents.map((item, index) => (
                <button
                  type="button"
                  key={item.label}
                  aria-pressed={intent === index}
                  onClick={() => setIntent(index)}
                >
                  <span>{item.label}</span>
                  <span className="intent-indicator" aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="conversation-subject">
              <span>Draft subject</span>
              <p key={intent}>{chosenIntent.subject}</p>
            </div>
            <a
              className="conversation-action"
              href={`${mailAddress}?subject=${encodeURIComponent(chosenIntent.subject)}`}
            >
              <span>Open email draft</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="contact-bottom">
          <div className="direct-contact">
            <p className="contact-detail-label">Direct email</p>
            <a className="contact-email" href={mailAddress}>
              {SITE_IDENTITY.email}
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
            <button
              className={`copy-email ${copied ? "is-copied" : ""}`}
              aria-label={copied ? "Email copied" : "Copy email"}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE_IDENTITY.email);
                  setCopied(true);
                } catch {
                  window.location.href = mailAddress;
                }
              }}
            >
              {copied ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              <span role="status">
                {copied ? "Email copied" : "Copy email"}
              </span>
            </button>
            <p className="contact-location">{SITE_IDENTITY.location}</p>
          </div>
          <div className="contact-channel-group">
            <p className="contact-detail-label">More ways to connect</p>
            <div className="contact-channels">
              {SITE_IDENTITY.socials.map((social) => (
                <a key={social.label} href={social.href} {...externalLink}>
                  <span>{social.label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
              <button type="button" onClick={onResume}>
                Résumé <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <a href={`tel:${SITE_IDENTITY.phone.replace(/\s+/g, "")}`}>
                {SITE_IDENTITY.phone}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="contact-handoff" ref={handoffRef} aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

const footerLinks = [
  ["#about", "About"],
  ["#work", "Work"],
  ["#capabilities", "Expertise"],
  ["#experience", "Experience"],
  ["#philosophy", "Philosophy"],
  ["#contact", "Contact"],
];

export function ClosingFooter({ caseStudy = false }: { caseStudy?: boolean }) {
  const footerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const { gsap } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const brand = footer.querySelector(".footer-brand-text");
      const trigger = footer.querySelector(".footer-brand-mask");
      if (!brand || !trigger) return;
      gsap.fromTo(
        brand,
        { yPercent: 65 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top 94%",
            end: "clamp(top 63%)",
            scrub: true,
          },
        },
      );
    });
    return () => media.revert();
  }, [caseStudy]);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="shell footer-shell">
        <div className="footer-top">
          <div className="footer-identity">
            <a href="#home" className="footer-name">
              {SITE_IDENTITY.name}
            </a>
            <p>{SITE_IDENTITY.role}</p>
            <p className="footer-location">{SITE_IDENTITY.location}</p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {footerLinks.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <Magnetic className="footer-return-wrap">
            <a href="#home" className="footer-return">
              <span>{caseStudy ? "Back to home" : "Back to top"}</span>
              <ArrowUp size={30} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </Magnetic>
        </div>
        <a
          href="#home"
          className="footer-brand-mask"
          aria-label={`${SITE_IDENTITY.handle} home`}
        >
          <span className="footer-brand-text">
            atharv<span>.</span>devx
          </span>
        </a>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE_IDENTITY.name}
          </span>
          <div className="footer-socials">
            {SITE_IDENTITY.socials.map((social) => (
              <a key={social.label} href={social.href} {...externalLink}>
                {social.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
