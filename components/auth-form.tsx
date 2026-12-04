'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'

type AuthMode = 'sign-in' | 'sign-up'

const MODE_COPY = {
  'sign-in': {
    heading: 'Sign in to TrustGate402',
    description: 'Use the email and password for your account.',
    submit: 'Sign in',
    pending: 'Signing in...',
    failure: 'The email or password is incorrect.',
    switchPrompt: 'New to TrustGate402?',
    switchLabel: 'Create an account',
    switchHref: '/sign-up',
  },
  'sign-up': {
    heading: 'Create your account',
    description: 'Passwords need at least 8 characters.',
    submit: 'Create account',
    pending: 'Creating account...',
    failure: 'We could not create that account. Try a different email.',
    switchPrompt: 'Already have an account?',
    switchLabel: 'Sign in',
    switchHref: '/sign-in',
  },
} as const

const FIELD_CLASS =
  'h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const copy = MODE_COPY[mode]
  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsPending(true)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        setError(copy.failure)
        return
      }

      router.push('/')
      router.refresh()
    } catch {
      setError('Something went wrong. Try again in a moment.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-16">
      <section
        aria-labelledby="auth-heading"
        className="w-full max-w-sm rounded-xl border border-border bg-card p-8"
      >
        <Link
          href="/"
          className="font-mono text-xs tracking-widest text-muted-foreground uppercase underline-offset-4 hover:underline"
        >
          TrustGate402
        </Link>
        <h1
          id="auth-heading"
          className="mt-4 text-2xl font-semibold tracking-tight text-foreground text-balance"
        >
          {copy.heading}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {copy.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          {isSignUp && (
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                autoComplete="name"
                className={FIELD_CLASS}
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              className={FIELD_CLASS}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className={FIELD_CLASS}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending ? copy.pending : copy.submit}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {copy.switchPrompt}{' '}
          <Link
            href={copy.switchHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {copy.switchLabel}
          </Link>
        </p>
      </section>
    </main>
  )
}
