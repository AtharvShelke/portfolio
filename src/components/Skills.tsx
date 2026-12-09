import { TECH_MATRIX } from '../constants.js';

export default function Skills() {
  return (
    <section id="capabilities" className="py-20 sm:py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Systems stack
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              Technical matrix
            </h2>
          </div>

          <p className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed">
            Technology choices focused on type safety, predictable latency, and maintainable production operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TECH_MATRIX.map((group, idx) => (
            <article
              key={group.category}
              className="p-6 sm:p-7 rounded-2xl bg-bg border border-border flex flex-col justify-between gap-6"
            >
              <div>
                <span className="text-xs font-mono text-accent tabular-nums block mb-3">
                  0{idx + 1}
                </span>

                <h3 className="text-lg font-medium text-text mb-2">
                  {group.category}
                </h3>

                <p className="text-sm text-text-muted leading-relaxed mb-6">
                  {group.description}
                </p>

                <ul className="space-y-2 pt-4 border-t border-border">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-2 rounded-lg bg-surface border border-border text-xs font-mono text-text-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
