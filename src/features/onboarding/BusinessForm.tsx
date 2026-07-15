'use client'

import { useActionState, useState } from 'react'
import { createBusinessAction, type OnboardingState } from './actions'
import { INDUSTRIES } from './industries'
import { SubmitButton } from '@/features/auth/SubmitButton'
import type { IndustryType } from '@/types/database'

export function BusinessForm() {
  const [state, formAction] = useActionState<OnboardingState, FormData>(createBusinessAction, null)
  const [selected, setSelected] = useState<IndustryType | null>(null)

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="industry" value={selected ?? ''} />

      <div className="space-y-3">
        <label className="text-sm font-medium">Pick your industry</label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {INDUSTRIES.map((industry) => {
            const active = selected === industry.value
            return (
              <button
                type="button"
                key={industry.value}
                onClick={() => setSelected(industry.value)}
                className={
                  'rounded-lg border p-4 text-left transition-colors ' +
                  (active
                    ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900'
                    : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600')
                }
              >
                <div className="text-sm font-medium">{industry.label}</div>
                <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{industry.description}</div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="name" className="text-sm font-medium">Business name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      {state && 'error' in state && <p className="text-sm text-red-600">{state.error}</p>}

      <SubmitButton>Create business</SubmitButton>
    </form>
  )
}
