'use client'

import { useState } from 'react'
import { type Caller, handshakeSteps } from '@/lib/trustgate-content'
import { SectionHeading } from './section-heading'
import { TracePanel } from './trace-panel'

const callerOptions: { value: Caller; label: string }[] = [
  { value: 'verified', label: 'Verified agent' },
  { value: 'anonymous', label: 'Anonymous bot' },
]

const focusRing = 'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function HandshakeSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [caller, setCaller] = useState<Caller>('verified')
  const activeStep = handshakeSteps[activeIndex]
  const callerLabel = callerOptions.find((option) => option.value === caller)?.label ?? ''

  return (
    <section
      id="handshake"
      aria-labelledby="handshake-heading"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 md:py-28"
    >
      <SectionHeading
        id="handshake-heading"
        eyebrow="Protocol handshake"
        title="One drop-in handshake for accountable agents"
        description="Step through the request path, then switch the caller to see how an unverified bot is stopped at the gate."
      />

      <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-start">
        <ol className="flex flex-col gap-2">
          {handshakeSteps.map((step, index) => {
            const isActive = index === activeIndex
            return (
              <li key={step.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full flex-col gap-1 rounded-lg border p-4 text-left transition-colors ${focusRing} ${
                    isActive
                      ? 'border-primary bg-card shadow-sm'
                      : 'border-transparent hover:border-border hover:bg-card/60'
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Step {index + 1}
                  </span>
                  <span className="text-base font-semibold tracking-tight">{step.label}</span>
                  {isActive && (
                    <span className="pt-1 text-sm leading-relaxed text-muted-foreground">{step.summary}</span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>

        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Caller type" className="inline-flex w-fit rounded-md border border-border bg-card p-1">
            {callerOptions.map((option) => {
              const isSelected = option.value === caller
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCaller(option.value)}
                  className={`rounded-sm px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                    isSelected ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          <TracePanel
            label={`${activeStep.label} trace for ${callerLabel.toLowerCase()}`}
            lines={activeStep.trace[caller]}
          />
        </div>
      </div>
    </section>
  )
}
