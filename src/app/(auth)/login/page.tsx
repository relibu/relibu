'use client'

import Link from 'next/link'
import { Suspense, useActionState } from 'react'
import { useSearchParams } from 'next/navigation'
import { signInAction, type AuthActionState } from '@/features/auth/actions'
import { SubmitButton } from '@/features/auth/SubmitButton'

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginForm next="/dashboard" />}>
      <LoginPageInner />
    </Suspense>
  )
}

function LoginPageInner() {
  const searchParams = useSearchParams()
  const next = searchParams.get('next') ?? '/dashboard'
  return <LoginForm next={next} />
}

function LoginForm({ next }: { next: string }) {
  const [state, formAction] = useActionState<AuthActionState, FormData>(signInAction, null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">Log in</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Welcome back to Relibu.</p>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <Link href="/forgot-password" className="text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Forgot?</Link>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>

        {state && 'error' in state && (
          <p className="text-sm text-red-600">{state.error}</p>
        )}

        <SubmitButton>Log in</SubmitButton>
      </form>

      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        No account?{' '}
        <Link href="/signup" className="font-medium text-zinc-950 hover:underline dark:text-zinc-50">Sign up</Link>
      </p>
    </div>
  )
}
