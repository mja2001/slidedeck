import { roadmapPhases } from '@/lib/trustgate-content'
import { SectionHeading } from './section-heading'

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="roadmap-heading"
        eyebrow="Path to mainnet"
        title="From testnet prototype to production agent infrastructure"
      />

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {roadmapPhases.map((phase) => (
          <article key={phase.title} className="flex flex-col gap-4 border-t-2 border-primary pt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{phase.timeframe}</p>
            <h3 className="text-xl font-semibold tracking-tight">{phase.title}</h3>
            <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
              {phase.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
