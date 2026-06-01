// ─── Row types ───────────────────────────────────────────────
// All must be `type` aliases (not `interface`) for @supabase/supabase-js
// conditional type constraints to resolve correctly.

export type SocialLink = {
  label: string
  url: string
}

export type ProfileRow = {
  id: number
  name: string
  eyebrow: string | null
  role_html: string | null
  intro: string | null
  about_eyebrow: string | null
  about_title: string | null
  about_p1: string | null
  about_p2_title: string | null
  about_p2: string | null
  contact_line: string | null
  email: string | null
  cv_url: string | null
  hero_image: string | null
  about_image: string | null
  socials: SocialLink[] | null
  cta_title: string | null
  cta_body: string | null
}

export type StatRow = {
  id: string
  kind: 'badge' | 'counter'
  position: number
  value: string
  caption: string
}

export type ServiceRow = {
  id: string
  position: number
  tag: string | null
  title: string
  description: string
  featured: boolean | null
}

export type SkillRow = {
  id: string
  position: number
  name: string
  level: string | null
  percent: number
}

export type ProjectRow = {
  id: string
  position: number
  title: string
  category: string | null
  description: string
  status: string | null
  accent: string | null
  stack: string[] | null
  filters: string[] | null
  image: string | null
}

export type AdminRow = { email: string }

// ─── Insert types ────────────────────────────────────────────
type ProfileInsert = {
  id?: number
  name?: string
  eyebrow?: string | null
  role_html?: string | null
  intro?: string | null
  about_eyebrow?: string | null
  about_title?: string | null
  about_p1?: string | null
  about_p2_title?: string | null
  about_p2?: string | null
  contact_line?: string | null
  email?: string | null
  cv_url?: string | null
  hero_image?: string | null
  about_image?: string | null
  socials?: SocialLink[] | null
  cta_title?: string | null
  cta_body?: string | null
}

type StatInsert = {
  id?: string
  kind: 'badge' | 'counter'
  position?: number
  value: string
  caption: string
}

type ServiceInsert = {
  id?: string
  position?: number
  tag?: string | null
  title: string
  description: string
  featured?: boolean | null
}

type SkillInsert = {
  id?: string
  position?: number
  name: string
  level?: string | null
  percent?: number
}

type ProjectInsert = {
  id?: string
  position?: number
  title: string
  category?: string | null
  description: string
  status?: string | null
  accent?: string | null
  stack?: string[] | null
  filters?: string[] | null
  image?: string | null
}

// ─── Database type (type alias required, not interface) ───────
export type Database = {
  public: {
    Tables: {
      profile: {
        Row: ProfileRow
        Insert: ProfileInsert
        Update: Partial<ProfileInsert>
        Relationships: []
      }
      stats: {
        Row: StatRow
        Insert: StatInsert
        Update: Partial<StatInsert>
        Relationships: []
      }
      services: {
        Row: ServiceRow
        Insert: ServiceInsert
        Update: Partial<ServiceInsert>
        Relationships: []
      }
      skills: {
        Row: SkillRow
        Insert: SkillInsert
        Update: Partial<SkillInsert>
        Relationships: []
      }
      projects: {
        Row: ProjectRow
        Insert: ProjectInsert
        Update: Partial<ProjectInsert>
        Relationships: []
      }
      admins: {
        Row: AdminRow
        Insert: AdminRow
        Update: Partial<AdminRow>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      is_admin: {
        Args: Record<string, never>
        Returns: boolean
      }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

// ─── Convenience aliases ─────────────────────────────────────
export type Profile = ProfileRow
export type Stat = StatRow
export type Service = ServiceRow
export type Skill = SkillRow
export type Project = ProjectRow
