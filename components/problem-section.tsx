import { problems } from '@/lib/trustgate-content'
import { SectionHeading } from './section-heading'

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="problem-heading"
        eyebrow="The problem"
        title="Anonymous AI agents break real-world APIs and commerce"
        description="Agents can already discover tools over MCP and A2A and pay per call with x402. Anonymity still blocks production adoption."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {problems.map((problem) => (
          <article key={problem.title} className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{problem.title}</h3>
            <ul className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
              {problem.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
