import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { BusinessForm } from '@/features/onboarding/BusinessForm'

export default async function OnboardingBusinessPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: memberships } = await supabase
    .from('business_members')
    .select('business_id')
    .eq('user_id', user.id)
    .limit(1)

  if (memberships && memberships.length > 0) redirect('/dashboard')

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold">Set up your business</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Tell us what you do so we can tailor Relibu to fit.</p>
      </div>
      <BusinessForm />
    </div>
  )
}
