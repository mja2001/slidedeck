import { gatingSnippet, setupSteps } from '@/lib/trustgate-content'
import { SectionHeading } from './section-heading'

export function DeveloperSection() {
  return (
    <section
      id="developers"
      aria-labelledby="developers-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="developers-heading"
        eyebrow="Developer experience"
        title="Add accountability and x402 payments in minutes"
      />

      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-start">
        <pre
          tabIndex={0}
          aria-label="Example code that gates an Express route and an MCP tool"
          className="overflow-x-auto rounded-lg bg-foreground p-5 font-mono text-sm leading-relaxed text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <code>{gatingSnippet}</code>
        </pre>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold tracking-tight">Zero-friction setup</h3>
          <ul className="flex flex-col gap-3">
            {setupSteps.map((step) => (
              <li key={step} className="flex gap-3 border-b border-border pb-3 font-mono text-sm leading-relaxed text-muted-foreground">
                <span aria-hidden="true" className="text-primary">
                  $
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
