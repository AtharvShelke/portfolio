import { useEffect, useState } from 'react';
import { FileText, Menu, X, ArrowUpRight } from 'lucide-react';
import type Lenis from 'lenis';

interface NavbarProps {
  onOpenResume?: () => void;
  onOpenBrochure?: () => void;
}

const navItems = [
  { name: 'Overview', href: '#home', id: 'home' },
  { name: 'Solutions', href: '#solutions', id: 'solutions' },
  { name: 'Work', href: '#work', id: 'work' },
  { name: 'Process', href: '#framework', id: 'framework' },
  { name: 'Estimator', href: '#estimator', id: 'estimator' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenResume, onOpenBrochure }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;

    if (targetId === 'home') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      if (lenis) {
        lenis.scrollTo(element, { offset: -72, duration: 1.0 });
      } else {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-bg/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Flat Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, 'home')}
          className="flex items-center gap-2.5 text-text hover:text-white transition-colors shrink-0"
        >
          <span className="w-2 h-2 rounded-xs bg-accent" aria-hidden="true" />
          <span className="text-base font-semibold tracking-tight">Atharv</span>
          <span className="text-xs font-mono text-text-subtle hidden sm:inline">
            AI Systems
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-text bg-surface-hover font-medium'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg surface-raised surface-interactive text-xs font-medium text-text-muted hover:text-text cursor-pointer active:scale-[0.98]"
            >
              <FileText className="w-4 h-4" strokeWidth={1.5} />
              <span>CV</span>
            </button>
          )}

          {onOpenBrochure && (
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-text text-bg hover:bg-white text-xs font-medium transition-colors duration-150 cursor-pointer active:scale-[0.98]"
            >
              <span>Capabilities</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg surface-raised text-text-muted hover:text-text cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="lg:hidden border-t border-border bg-bg px-4 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-surface-hover text-text font-medium'
                    : 'text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                {item.name}
              </a>
            );
          })}
          {onOpenResume && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full mt-2 flex items-center gap-2 px-3 py-2.5 rounded-lg surface-raised text-sm text-text-muted hover:text-text text-left cursor-pointer"
            >
              <FileText className="w-4 h-4" strokeWidth={1.5} />
              <span>Preview CV</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
