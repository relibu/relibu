'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { IndustryType } from '@/types/database'

const VALID_INDUSTRIES: IndustryType[] = [
  'general_service',
  'restaurant',
  'retail',
  'salon',
  'professional_services',
  'health_wellness',
]

export type OnboardingState = { error: string } | null

export async function createBusinessAction(
  _prev: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const name = String(formData.get('name') ?? '').trim()
  const industry = String(formData.get('industry') ?? '') as IndustryType

  if (!name) return { error: 'Business name is required.' }
  if (name.length > 120) return { error: 'Business name is too long.' }
  if (!VALID_INDUSTRIES.includes(industry)) return { error: 'Pick an industry.' }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'You must be signed in.' }

  const { error } = await supabase
    .from('businesses')
    .insert({ name, industry, owner_id: user.id })

  if (error) return { error: error.message }

  redirect('/dashboard')
}
