import type { TraceLine } from '@/lib/trustgate-content'

type TracePanelProps = {
  label: string
  lines: TraceLine[]
}

function linePrefix(line: TraceLine) {
  if (line.kind === 'request') return '>'
  if (line.kind === 'response') return '<'
  if (line.kind === 'note') return '#'
  return line.passed ? '+' : '!'
}

function lineTone(line: TraceLine) {
  if (line.kind === 'response' && line.highlight) return 'text-accent'
  if (line.kind === 'check' && !line.passed) return 'text-accent'
  return 'text-background'
}

export function TracePanel({ label, lines }: TracePanelProps) {
  return (
    <section
      aria-label={label}
      className="flex flex-col gap-4 rounded-lg bg-foreground p-5 font-mono text-sm leading-relaxed text-background md:p-6"
    >
      <header className="flex items-center gap-2 border-b border-background/20 pb-3 text-xs uppercase tracking-widest text-background/70">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
        Protocol trace
      </header>
      <ol className="flex flex-col gap-3 overflow-x-auto">
        {lines.map((line, index) => (
          <li key={index} className={`flex gap-3 whitespace-pre ${lineTone(line)}`}>
            <span aria-hidden="true" className="w-3 shrink-0 text-background/50">
              {linePrefix(line)}
            </span>
            <span>
              {line.text}
              {line.kind === 'check' && (
                <span className="ml-2 text-background/60">{line.passed ? '[pass]' : '[fail]'}</span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
