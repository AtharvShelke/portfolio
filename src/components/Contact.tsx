import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_SIGNAL } from '../constants.js';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        form.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-mono text-text-subtle mb-2">
                Technical consultation
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text mb-4">
                Start a project scope
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Whether you are launching an AI pipeline, re-architecting an ERP, or need full-stack systems engineering, share your specifications below.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-xs font-mono text-positive">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Under 4-hour response during business hours</span>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:atharvshelke964@gmail.com"
                className="p-4 rounded-xl surface-panel surface-interactive flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-bg-deep border border-border flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-text-subtle">Email</p>
                  <p className="text-sm font-medium text-text group-hover:text-accent transition-colors truncate">
                    atharvshelke964@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+917517616955"
                className="p-4 rounded-xl surface-panel surface-interactive flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-bg-deep border border-border flex items-center justify-center text-accent shrink-0">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-mono text-text-subtle">Phone / WhatsApp</p>
                  <p className="text-sm font-medium text-text group-hover:text-accent transition-colors tabular-nums">
                    +91 75176 16955
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-xl surface-panel flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-bg-deep border border-border flex items-center justify-center text-text-muted shrink-0">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-mono text-text-subtle">Location</p>
                  <p className="text-sm font-medium text-text">
                    Maharashtra, India · Remote worldwide
                  </p>
                </div>
              </div>
            </div>

            {TESTIMONIALS_SIGNAL.length > 0 && (
              <blockquote className="p-5 rounded-xl surface-panel space-y-2">
                <p className="text-sm text-text-muted leading-relaxed">
                  "{TESTIMONIALS_SIGNAL[0].quote}"
                </p>
                <footer className="text-xs font-mono text-text-subtle">
                  — {TESTIMONIALS_SIGNAL[0].author}, {TESTIMONIALS_SIGNAL[0].role}
                </footer>
              </blockquote>
            )}
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 surface-panel p-6 sm:p-8 lg:p-10 rounded-2xl">
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="text-xl sm:text-2xl font-medium text-text mb-1.5">
                Book a 20-minute architecture session
              </h3>
              <p className="text-sm text-text-muted">
                Direct technical review with Atharv. No agency handoffs.
              </p>
            </div>

            <form
              className="space-y-5"
              action="https://api.web3forms.com/submit"
              method="POST"
              onSubmit={handleSubmit}
            >
              <input
                type="hidden"
                name="access_key"
                value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE'}
              />
              <input type="hidden" name="redirect" value="false" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-medium text-text-muted">
                    Name or organization
                  </label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    required
                    className="w-full h-11 bg-bg-deep border border-border rounded-lg px-3.5 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:border-accent transition-colors"
                    placeholder="Alex Vance, Retail Dynamics"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-medium text-text-muted">
                    Work email
                  </label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    required
                    className="w-full h-11 bg-bg-deep border border-border rounded-lg px-3.5 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:border-accent transition-colors"
                    placeholder="alex@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="block text-xs font-medium text-text-muted">
                  Engagement type
                </label>
                <input
                  name="subject"
                  type="text"
                  id="subject"
                  className="w-full h-11 bg-bg-deep border border-border rounded-lg px-3.5 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:border-accent transition-colors"
                  placeholder="Custom ERP build, AI pipeline integration, Next.js platform"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-medium text-text-muted">
                  Requirements and timeline
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  className="w-full bg-bg-deep border border-border rounded-lg p-3.5 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:border-accent transition-colors resize-y"
                  placeholder="Describe the bottleneck, target capabilities, expected scale, and timeline"
                />
              </div>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-positive/10 border border-positive/25 text-positive text-xs font-mono flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Specification received. Expect a response within 4 business hours.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-negative/10 border border-negative/25 text-negative text-xs font-mono space-y-2"
                >
                  <p>Submission gateway unavailable. Send your brief directly via email:</p>
                  <a
                    href="mailto:atharvshelke964@gmail.com?subject=Technical%20Consultation%20Inquiry&body=Hi%20Atharv,%20I%20would%20like%20to%20discuss%20a%20project%20inquiry."
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 text-text hover:text-accent"
                  >
                    Open email client
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 px-5 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-bg font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.98]"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send technical inquiry'}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="flex items-center justify-center gap-3 text-xs font-mono text-text-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-positive" strokeWidth={1.5} />
                  <span>NDA protected</span>
                </span>
                <span>·</span>
                <span>Direct architect response</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
