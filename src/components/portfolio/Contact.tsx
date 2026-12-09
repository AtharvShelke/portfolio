import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Github, Linkedin } from 'lucide-react';
import { SITE_IDENTITY } from '../../data/portfolioData';
import { initSectionChoreography } from '../../lib/choreography';
import Magnetic from './Magnetic';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return initSectionChoreography(el);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_IDENTITY.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 sm:py-32 bg-bg border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Headline & Primary CTA */}
          <div className="lg:col-span-7 space-y-6">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              08 · Contact
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.08] text-text text-balance"
            >
              Have a problem worth solving?
            </h2>
            <p
              data-reveal="body"
              className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed"
            >
              Whether you are hiring for a full-stack engineering role, building an AI-powered product, or re-architecting an internal platform, reach out directly.
            </p>

            <div data-reveal="action" className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="inline-flex items-center gap-2.5 h-12 px-6 rounded-lg bg-accent hover:bg-accent-hover text-text-dark font-medium text-sm transition-colors active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an email</span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 h-12 px-5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-strong text-text font-mono text-xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-positive" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-text-muted" />
                    <span>{SITE_IDENTITY.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Direct Channels revealed individually */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            <a
              data-reveal="bullet"
              href={`tel:${SITE_IDENTITY.phone.replace(/\s+/g, '')}`}
              className="p-4 rounded-xl bg-surface border border-border hover:border-border-strong transition-colors flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-accent" />
                <div>
                  <p className="text-xs font-mono text-text-subtle">Phone / WhatsApp</p>
                  <p className="text-sm font-medium text-text tabular-nums">
                    {SITE_IDENTITY.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-subtle group-hover:text-text transition-colors" />
            </a>

            <a
              data-reveal="bullet"
              href="https://github.com/AtharvShelke"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-surface border border-border hover:border-border-strong transition-colors flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <Github className="w-4 h-4 text-accent" />
                <div>
                  <p className="text-xs font-mono text-text-subtle">GitHub</p>
                  <p className="text-sm font-medium text-text">github.com/AtharvShelke</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-subtle group-hover:text-text transition-colors" />
            </a>

            <a
              data-reveal="bullet"
              href="https://www.linkedin.com/in/atharvdevx/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-surface border border-border hover:border-border-strong transition-colors flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <Linkedin className="w-4 h-4 text-accent" />
                <div>
                  <p className="text-xs font-mono text-text-subtle">LinkedIn</p>
                  <p className="text-sm font-medium text-text">linkedin.com/in/atharvdevx</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-subtle group-hover:text-text transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
