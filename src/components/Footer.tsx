import { ArrowUpRight, Github, Linkedin, Twitter, Instagram, ShieldCheck } from 'lucide-react';

const SOCIAL_LINKS = [
  { label: 'X (Twitter)', href: 'https://x.com/Atharvdevx', icon: Twitter },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/atharvdevx/', icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/atharv.devx/', icon: Instagram },
  { label: 'GitHub', href: 'https://github.com/AtharvShelke', icon: Github },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-mono text-accent">Atharv Studio</p>
              <h2 className="text-2xl font-medium tracking-tight text-text">
                Production AI solutions and enterprise systems
              </h2>
              <p className="text-text-muted max-w-sm text-sm leading-relaxed">
                Systems engineering practice focused on autonomous lead attribution, deterministic LLM pipelines, and custom operations platforms.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg surface-raised surface-interactive flex items-center justify-center text-text-muted hover:text-text"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-text-subtle">Navigation</h3>
            <ul className="space-y-2">
              {[
                { label: 'Overview', href: '#home' },
                { label: 'Solutions', href: '#solutions' },
                { label: 'Case studies', href: '#work' },
                { label: 'Delivery process', href: '#framework' },
                { label: 'Scope estimator', href: '#estimator' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-text-muted hover:text-text transition-colors inline-flex items-center gap-1"
                  >
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-text-subtle">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/Atharv_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-text transition-colors inline-flex items-center gap-1"
                >
                  <span>Technical CV (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href="mailto:atharvshelke964@gmail.com"
                  className="text-sm text-text-muted hover:text-text transition-colors inline-flex items-center gap-1"
                >
                  <span>Direct email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-subtle">
          <p>&copy; {new Date().getFullYear()} Atharv Studio. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-positive" strokeWidth={1.5} />
            <span>Next.js 16 · React 19 · PostgreSQL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
