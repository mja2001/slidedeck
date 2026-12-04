import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { REPOSITORY_URL, heroCredentials } from '@/lib/trustgate-content'

const focusRing = 'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="mx-auto w-full max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-24">
      <div className="flex max-w-4xl flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Concordium Trusted Agents Hackathon &middot; Encode Club
        </p>
        <h1 id="hero-heading" className="text-balance text-5xl font-semibold tracking-tight md:text-7xl">
          Accountable agents. Zero PII. Pay per call.
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          TrustGate402 gates MCP and A2A endpoints with ERC-8004 agent cards, Concordium ZK compliance
          badges, and HTTP 402 micropayments. Sybil bots are blocked at the gate, and verified agents
          pay per call.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#handshake"
            className={`inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 ${focusRing}`}
          >
            Follow the handshake
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-medium hover:bg-secondary ${focusRing}`}
          >
            View repository
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <ul className="flex flex-wrap gap-2 pt-4">
          {heroCredentials.map((credential) => (
            <li
              key={credential}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {credential}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
