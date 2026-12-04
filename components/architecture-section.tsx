import { packages, stackLayers } from '@/lib/trustgate-content'
import { BadgeCheck, Coins, Fingerprint, type LucideIcon } from 'lucide-react'
import { SectionHeading } from './section-heading'

const layerIcons: LucideIcon[] = [Fingerprint, BadgeCheck, Coins]

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="architecture-heading"
        eyebrow="Built on Concordium"
        title="Deep native integration across the Concordium stack"
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {stackLayers.map((layer, index) => {
          const Icon = layerIcons[index]
          return (
            <article key={layer.title} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold tracking-tight">{layer.title}</h3>
                <p className="font-mono text-xs text-muted-foreground">{layer.subtitle}</p>
              </div>
              <p className="leading-relaxed text-muted-foreground">{layer.body}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-16 flex flex-col gap-6">
        <h3 className="text-xl font-semibold tracking-tight">Full-stack TypeScript monorepo</h3>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {packages.map((item) => (
            <li key={item.name} className="flex flex-col gap-3 bg-card p-6">
              <span className="font-mono text-sm font-medium text-primary">{item.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{item.pkg}</span>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
