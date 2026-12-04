import { features } from '@/lib/trustgate-content'
import { SectionHeading } from './section-heading'

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="features-heading"
        eyebrow="Features"
        title="Everything a gated API needs to accept accountable agents"
        description="Identity, policy, and payment checks ship as one TypeScript toolkit that sits in front of your existing endpoints."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{feature.tag}</p>
            <h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
