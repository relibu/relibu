'use client'

import { useActionState } from 'react'
import { resetPasswordAction, type AuthActionState } from '@/features/auth/actions'
import { SubmitButton } from '@/features/auth/SubmitButton'

export default function ResetPasswordPage() {
  const [state, formAction] = useActionState<AuthActionState, FormData>(resetPasswordAction, null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">Set a new password</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Choose a strong password you don&apos;t use elsewhere.</p>
      </div>

      <form action={formAction} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium">New password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>

        {state && 'error' in state && <p className="text-sm text-red-600">{state.error}</p>}

        <SubmitButton>Update password</SubmitButton>
      </form>
    </div>
  )
}
