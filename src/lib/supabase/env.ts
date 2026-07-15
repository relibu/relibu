export function getSupabasePublicEnv(): { url: string; publishableKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url) {
    throw new Error(
      'Missing environment variable: NEXT_PUBLIC_SUPABASE_URL\n' +
        'Add it to .env.local for local development or to Vercel Environment Variables for deployments.'
    )
  }

  if (!publishableKey) {
    throw new Error(
      'Missing environment variable: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY\n' +
        'Add it to .env.local for local development or to Vercel Environment Variables for deployments.'
    )
  }

  return { url, publishableKey }
}
