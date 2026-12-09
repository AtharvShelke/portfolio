import { ArrowUpRight } from 'lucide-react';
import { SITE_IDENTITY } from '../../data/portfolioData';

export default function PortfolioFooter() {
  return (
    <footer className="bg-bg-deep py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-xs bg-accent" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-text">
              {SITE_IDENTITY.name} · {SITE_IDENTITY.handle}
            </span>
          </div>
          <p className="text-xs font-mono text-text-subtle">
            &copy; {new Date().getFullYear()} {SITE_IDENTITY.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-text-muted">
          {SITE_IDENTITY.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
