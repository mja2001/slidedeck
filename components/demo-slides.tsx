import type { DeckSlide } from '@/components/slide-deck'
import {
  REPOSITORY_URL,
  features,
  gatingSnippet,
  handshakeSteps,
  heroCredentials,
  packages,
  problems,
  roadmapPhases,
  setupSteps,
  stackLayers,
} from '@/lib/trustgate-content'

export const demoSlides: DeckSlide[] = [
  {
    id: 'title',
    eyebrow: 'Concordium Trusted Agents Hackathon, Encode Club',
    title: 'Accountable agents. Zero PII. Pay per call.',
    content: (
      <div className="flex max-w-3xl flex-col gap-6">
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          TrustGate402 gates MCP and A2A endpoints with ERC-8004 agent cards, Concordium ZK compliance badges, and HTTP
          402 micropayments. Sybil bots are blocked at the gate, and verified agents pay per call.
        </p>
        <ul className="flex flex-wrap gap-2">
          {heroCredentials.map((item) => (
            <li key={item} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: 'problem',
    eyebrow: 'The problem',
    title: 'Open APIs cannot tell agents apart',
    content: (
      <div className="grid gap-6 md:grid-cols-2">
        {problems.map((problem) => (
          <article key={problem.title} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-semibold tracking-tight">{problem.title}</h2>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              {problem.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    ),
  },
  {
    id: 'handshake',
    eyebrow: 'The solution',
    title: 'One drop-in handshake for accountable agents',
    content: (
      <ol className="grid gap-4 md:grid-cols-2">
        {handshakeSteps.map((step, i) => (
          <li key={step.id} className="flex gap-4 rounded-lg border border-border bg-card p-5">
            <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight">{step.label}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: 'features',
    eyebrow: 'Features',
    title: 'Everything a gated API needs',
    content: (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{feature.tag}</p>
            <h2 className="text-lg font-semibold tracking-tight">{feature.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'architecture',
    eyebrow: 'Architecture',
    title: 'Deep native integration across the Concordium stack',
    content: (
      <div className="grid gap-4 md:grid-cols-3">
        {stackLayers.map((layer) => (
          <article key={layer.title} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{layer.subtitle}</p>
            <h2 className="text-lg font-semibold tracking-tight">{layer.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{layer.body}</p>
          </article>
        ))}
      </div>
    ),
  },
  {
    id: 'developers',
    eyebrow: 'Developers',
    title: 'Ships as one TypeScript monorepo',
    content: (
      <div className="grid gap-6 lg:grid-cols-2">
        <ul className="flex flex-col gap-3">
          {packages.map((item) => (
            <li key={item.pkg} className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4">
              <p className="font-mono text-xs text-muted-foreground">
                {item.name} / {item.pkg}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
        <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground">
          <code>{gatingSnippet}</code>
        </pre>
      </div>
    ),
  },
  {
    id: 'roadmap',
    eyebrow: 'Path to mainnet',
    title: 'From testnet prototype to production',
    content: (
      <div className="grid gap-4 md:grid-cols-3">
        {roadmapPhases.map((phase) => (
          <article key={phase.title} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{phase.timeframe}</p>
            <h2 className="text-lg font-semibold tracking-tight">{phase.title}</h2>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              {phase.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    ),
  },
  {
    id: 'closing',
    eyebrow: 'Try it',
    title: 'Run the full protocol locally',
    content: (
      <div className="flex max-w-3xl flex-col gap-6">
        <ol className="flex flex-col gap-2 text-base leading-relaxed text-muted-foreground">
          {setupSteps.map((step) => (
            <li key={step} className="font-mono text-sm">
              {step}
            </li>
          ))}
        </ol>
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          View the repository
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    ),
  },
]
