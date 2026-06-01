// Build-time data fetching for static export.
// Uses a plain Supabase client (no cookies) — public-read RLS allows this.
// Falls back to seed data when env vars aren't set (local dev, CI without secrets).
import { createSupabaseBuildClient } from './supabase/build-client'
import {
  SEED_PROFILE,
  SEED_STATS,
  SEED_SERVICES,
  SEED_SKILLS,
  SEED_PROJECTS,
} from './seed-data'
import type { Profile, Stat, Service, Skill, Project } from './supabase/types'

const isConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your-project-url'

export async function fetchProfile(): Promise<Profile> {
  if (!isConfigured) return SEED_PROFILE
  const supabase = createSupabaseBuildClient()
  const { data, error } = await supabase
    .from('profile')
    .select('*')
    .eq('id', 1)
    .single()
  if (error || !data) return SEED_PROFILE
  return data as Profile
}

export async function fetchStats(): Promise<Stat[]> {
  if (!isConfigured) return SEED_STATS
  const supabase = createSupabaseBuildClient()
  const { data, error } = await supabase
    .from('stats')
    .select('*')
    .order('position')
  if (error || !data) return SEED_STATS
  return data as Stat[]
}

export async function fetchServices(): Promise<Service[]> {
  if (!isConfigured) return SEED_SERVICES
  const supabase = createSupabaseBuildClient()
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('position')
  if (error || !data) return SEED_SERVICES
  return data as Service[]
}

export async function fetchSkills(): Promise<Skill[]> {
  if (!isConfigured) return SEED_SKILLS
  const supabase = createSupabaseBuildClient()
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('position')
  if (error || !data) return SEED_SKILLS
  return data as Skill[]
}

export async function fetchProjects(): Promise<Project[]> {
  if (!isConfigured) return SEED_PROJECTS
  const supabase = createSupabaseBuildClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('position')
  if (error || !data) return SEED_PROJECTS
  return data as Project[]
}
