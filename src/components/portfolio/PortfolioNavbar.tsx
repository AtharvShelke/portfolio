import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Menu, X } from 'lucide-react';
import type Lenis from 'lenis';
import { SITE_IDENTITY } from '../../data/portfolioData';
import { EASE_EDITORIAL } from '../../lib/motionTokens';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Philosophy', id: 'philosophy' },
  { label: 'Capabilities', id: 'capabilities' },
  { label: 'Work', id: 'work' },
  { label: 'Depth', id: 'depth' },
  { label: 'Experience', id: 'experience' },
  { label: 'About', id: 'about' },
];

export default function PortfolioNavbar({ onOpenResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    const targets = ['home', ...NAV_ITEMS.map((item) => item.id), 'contact'];
    for (const id of targets) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (id === 'home') {
      if (lenis) lenis.scrollTo(0, { duration: 0.95 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      if (lenis) lenis.scrollTo(el, { offset: -64, duration: 0.95 });
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-bg/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="flex items-center gap-2.5 text-text hover:text-white transition-colors shrink-0 group"
        >
          <span
            className="w-2 h-2 rounded-xs bg-accent transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="font-display text-base font-semibold tracking-tight">
            {SITE_IDENTITY.handle}
          </span>
        </a>

        {/* Desktop Nav with Fluid Active Pill */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  isActive ? 'text-text' : 'text-text-muted hover:text-text'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-surface border border-border"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-surface hover:bg-surface-hover border border-border text-xs font-medium text-text-muted hover:text-text transition-colors cursor-pointer active:scale-[0.98]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('contact');
            }}
            className="inline-flex items-center h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-text-dark text-xs font-medium transition-colors active:scale-[0.98]"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text cursor-pointer active:scale-95"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="md:hidden overflow-hidden bg-bg border-b border-border"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-surface text-accent'
                        : 'text-text-muted hover:text-text hover:bg-surface'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:text-text hover:bg-surface transition-colors cursor-pointer"
              >
                Preview CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
