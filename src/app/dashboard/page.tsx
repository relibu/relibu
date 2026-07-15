import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { modulesFor } from '@/features/dashboard/modules'
import { industryLabel } from '@/features/onboarding/industries'
import { SignOutButton } from '@/features/dashboard/SignOutButton'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: membership } = await supabase
    .from('business_members')
    .select('role, business_id')
    .eq('user_id', user.id)
    .limit(1)
    .maybeSingle()

  if (!membership) redirect('/onboarding/business')

  const { data: business } = await supabase
    .from('businesses')
    .select('id, name, industry')
    .eq('id', membership.business_id)
    .single()

  if (!business) redirect('/onboarding/business')

  const modules = modulesFor(business.industry)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500">{industryLabel(business.industry)}</p>
          <h1 className="mt-1 text-2xl font-semibold">{business.name}</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Signed in as {user.email} · {membership.role}
          </p>
        </div>
        <SignOutButton />
      </header>

      <section>
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-zinc-500">Modules</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {modules.map((m) => (
            <div
              key={m.key}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="text-sm font-medium">{m.label}</div>
              <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{m.description}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
