'use client'

import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type DeckSlide = {
  id: string
  eyebrow: string
  title: string
  content: ReactNode
}

export function SlideDeck({ slides }: { slides: DeckSlide[] }) {
  const [index, setIndex] = useState(0)
  const lastIndex = slides.length - 1
  const slide = slides[index]

  const goTo = useCallback(
    (nextIndex: number) => setIndex(Math.min(Math.max(nextIndex, 0), lastIndex)),
    [lastIndex],
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') goTo(index + 1)
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') goTo(index - 1)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goTo, index])

  return (
    <main className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="flex items-center justify-between px-6 py-4 md:px-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">TrustGate402 demo deck</p>
        <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
          {index + 1} / {slides.length}
        </p>
      </header>

      <section
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
        className="flex flex-1 flex-col justify-center gap-10 px-6 pb-10 md:px-10"
      >
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{slide.eyebrow}</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{slide.title}</h1>
        </div>
        <div className="min-w-0">{slide.content}</div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-4 md:px-10">
        <nav aria-label="Slide navigation" className="flex items-center gap-2">
          {slides.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}: ${item.title}`}
              aria-current={i === index ? 'step' : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-foreground' : 'bg-border hover:bg-muted-foreground'}`}
            />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => goTo(index - 1)} disabled={index === 0}>
            <ChevronLeft aria-hidden="true" />
            Previous
          </Button>
          <Button onClick={() => goTo(index + 1)} disabled={index === lastIndex}>
            Next
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </footer>
    </main>
  )
}
