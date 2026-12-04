import type { Metadata } from 'next'
import { SlideDeck } from '@/components/slide-deck'
import { demoSlides } from '@/components/demo-slides'

export const metadata: Metadata = {
  title: 'TrustGate402 demo deck',
  description: 'A slide-by-slide walkthrough of the TrustGate402 hackathon presentation.',
}

export default function DemoPage() {
  return <SlideDeck slides={demoSlides} />
}
