'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { forgotPasswordAction, type AuthActionState } from '@/features/auth/actions'
import { SubmitButton } from '@/features/auth/SubmitButton'

export default function ForgotPasswordPage() {
  const [state, formAction] = useActionState<AuthActionState, FormData>(forgotPasswordAction, null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">Reset your password</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          We&apos;ll email you a link to set a new password.
        </p>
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

        {state && 'error' in state && <p className="text-sm text-red-600">{state.error}</p>}
        {state && 'ok' in state && state.message && (
          <p className="text-sm text-emerald-600">{state.message}</p>
        )}

        <SubmitButton>Send reset link</SubmitButton>
      </form>

      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        <Link href="/login" className="font-medium text-zinc-950 hover:underline dark:text-zinc-50">Back to log in</Link>
      </p>
    </div>
  )
}
