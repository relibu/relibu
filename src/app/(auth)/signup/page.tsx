'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { signUpAction, type AuthActionState } from '@/features/auth/actions'
import { SubmitButton } from '@/features/auth/SubmitButton'

export default function SignupPage() {
  const [state, formAction] = useActionState<AuthActionState, FormData>(signUpAction, null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">Create your account</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Start building your business on Relibu.</p>
      </div>

      <form action={formAction} className="space-y-4">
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
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <p className="text-xs text-zinc-500">At least 8 characters.</p>
        </div>

        {state && 'error' in state && (
          <p className="text-sm text-red-600">{state.error}</p>
        )}
        {state && 'ok' in state && state.message && (
          <p className="text-sm text-emerald-600">{state.message}</p>
        )}

        <SubmitButton>Sign up</SubmitButton>
      </form>

      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Have an account?{' '}
        <Link href="/login" className="font-medium text-zinc-950 hover:underline dark:text-zinc-50">Log in</Link>
      </p>
    </div>
  )
}
