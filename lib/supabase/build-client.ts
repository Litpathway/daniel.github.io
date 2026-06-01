// Plain Supabase client for use at build time (no cookies / no SSR).
// Used by lib/queries.ts when generating static pages — reads public data
// with the anon key, RLS public-read policies allow this without a session.
import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

export function createSupabaseBuildClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
