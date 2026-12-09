import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type Lenis from 'lenis';

const SECTIONS = [
  { id: 'home', index: '01', label: 'Overview' },
  { id: 'philosophy', index: '02', label: 'Philosophy' },
  { id: 'capabilities', index: '03', label: 'Capabilities' },
  { id: 'work', index: '04', label: 'Selected Work' },
  { id: 'depth', index: '05', label: 'Technical Depth' },
  { id: 'experience', index: '06', label: 'Experience' },
  { id: 'about', index: '07', label: 'About' },
  { id: 'contact', index: '08', label: 'Contact' },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState('home');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (id === 'home') {
      if (lenis) lenis.scrollTo(0, { duration: 0.9 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      if (lenis) lenis.scrollTo(el, { offset: -64, duration: 0.9 });
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Subtle Desktop Wayfinding Rail */}
      <nav
        aria-label="Section wayfinding"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex items-center gap-2.5 py-1 cursor-pointer"
            >
              <span
                className={`text-[10px] font-mono transition-all duration-150 ${
                  isActive
                    ? 'opacity-100 text-accent translate-x-0'
                    : 'opacity-0 group-hover:opacity-100 text-text-muted translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block h-px transition-all duration-200 ${
                  isActive
                    ? 'w-6 bg-accent'
                    : 'w-3 bg-border-strong group-hover:w-5 group-hover:bg-text-muted'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Unobtrusive Back to Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => scrollTo('home')}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-lg bg-surface/90 backdrop-blur-md border border-border hover:border-accent/60 text-text-muted hover:text-accent flex items-center justify-center transition-colors shadow-lg cursor-pointer active:scale-95"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
