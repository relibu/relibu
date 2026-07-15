'use client'

import { signOutAction } from '@/features/auth/actions'

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="text-sm text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        Sign out
      </button>
    </form>
  )
}
