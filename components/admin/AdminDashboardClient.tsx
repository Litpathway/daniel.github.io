'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

import { ToastProvider } from '@/components/ui/Toast'
import ProfileForm from '@/components/admin/ProfileForm'
import StatsManager from '@/components/admin/StatsManager'
import ServicesManager from '@/components/admin/ServicesManager'
import SkillsManager from '@/components/admin/SkillsManager'
import ProjectsManager from '@/components/admin/ProjectsManager'
import type { Profile, Stat, Service, Skill, Project } from '@/lib/supabase/types'

type Section = 'profile' | 'stats' | 'services' | 'skills' | 'projects'

const SECTIONS: { id: Section; label: string; icon: string }[] = [
  { id: 'profile', label: 'Profile', icon: '◉' },
  { id: 'stats', label: 'Stats', icon: '◈' },
  { id: 'services', label: 'Services', icon: '◇' },
  { id: 'skills', label: 'Toolkit', icon: '▣' },
  { id: 'projects', label: 'Projects', icon: '▦' },
]

interface AdminData {
  profile: Profile | null
  stats: Stat[]
  services: Service[]
  skills: Skill[]
  projects: Project[]
}

const EMPTY_PROFILE: Profile = {
  id: 1, name: '', eyebrow: null, role_html: null, intro: null,
  about_eyebrow: null, about_title: null, about_p1: null,
  about_p2_title: null, about_p2: null, contact_line: null,
  email: null, cv_url: null, hero_image: null, about_image: null,
  socials: [], cta_title: null, cta_body: null,
}

export default function AdminPage() {
  return (
    <ToastProvider>
      <AdminDashboard />
    </ToastProvider>
  )
}

function AdminDashboard() {
  const router = useRouter()
  const supabase = createSupabaseBrowserClient()
  const [section, setSection] = useState<Section>('profile')
  const [loading, setLoading] = useState(true)
  const [accessDenied, setAccessDenied] = useState(false)
  const [data, setData] = useState<AdminData>({
    profile: null,
    stats: [],
    services: [],
    skills: [],
    projects: [],
  })

  const loadData = useCallback(async () => {
    const [profileRes, statsRes, servicesRes, skillsRes, projectsRes] = await Promise.all([
      supabase.from('profile').select('*').eq('id', 1).single(),
      supabase.from('stats').select('*').order('position'),
      supabase.from('services').select('*').order('position'),
      supabase.from('skills').select('*').order('position'),
      supabase.from('projects').select('*').order('position'),
    ])

    setData({
      profile: (profileRes.data as Profile | null) ?? EMPTY_PROFILE,
      stats: (statsRes.data as Stat[] | null) ?? [],
      services: (servicesRes.data as Service[] | null) ?? [],
      skills: (skillsRes.data as Skill[] | null) ?? [],
      projects: (projectsRes.data as Project[] | null) ?? [],
    })
  }, [supabase])

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/admin/login')
        return
      }

      // Defense-in-depth: verify admin status
      const { data: adminRow } = await supabase
        .from('admins')
        .select('email')
        .eq('email', user.email ?? '')
        .single()

      if (!adminRow) {
        setAccessDenied(true)
        setLoading(false)
        return
      }

      await loadData()
      setLoading(false)
    }
    init()
  }, [router, supabase, loadData])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-green border-t-transparent animate-spin" />
          <p className="font-body text-sm text-txt-dim">Loading dashboard…</p>
        </div>
      </div>
    )
  }

  if (accessDenied) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="text-center">
          <p className="font-display font-700 text-2xl text-txt mb-2">Access denied</p>
          <p className="font-body text-sm text-txt-dim mb-6">Your account is not on the admin list.</p>
          <button onClick={handleLogout} className="px-6 py-2 rounded-full border border-line text-txt-dim hover:border-green hover:text-green transition-colors text-sm">
            Sign out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top bar */}
      <header className="border-b border-line bg-bg-2 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-display font-700 text-lg text-txt hover:text-green transition-colors">
              <span className="text-green">/</span>admin
            </Link>
            <span className="text-line">|</span>
            <Link
              href="/"
              target="_blank"
              className="font-body text-xs text-txt-dim hover:text-green transition-colors flex items-center gap-1"
            >
              View site
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 8L8 2M5 2h3v3" />
              </svg>
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className="font-body text-sm text-txt-dim hover:text-green transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-52 border-r border-line p-4 gap-1 shrink-0">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left font-body text-sm transition-colors ${
                section === s.id
                  ? 'bg-green/10 text-green font-medium'
                  : 'text-txt-dim hover:text-txt hover:bg-card'
              }`}
            >
              <span className="font-mono text-xs opacity-60">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </aside>

        {/* Mobile section tabs */}
        <div className="md:hidden w-full">
          <div className="flex gap-1 p-3 border-b border-line bg-bg-2 overflow-x-auto">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`flex-none px-3 py-1.5 rounded-full text-xs font-body font-medium transition-colors whitespace-nowrap ${
                  section === s.id
                    ? 'bg-green text-on-green'
                    : 'bg-card text-txt-dim border border-line'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-3xl">
            <h1 className="font-display font-700 text-2xl text-txt mb-6">
              {SECTIONS.find((s) => s.id === section)?.label}
            </h1>

            {section === 'profile' && data.profile && (
              <ProfileForm
                initialData={data.profile}
                supabase={supabase}
                onSaved={loadData}
              />
            )}

            {section === 'stats' && (
              <StatsManager
                initialStats={data.stats}
                supabase={supabase}
                onSaved={loadData}
              />
            )}

            {section === 'services' && (
              <ServicesManager
                initialServices={data.services}
                supabase={supabase}
                onSaved={loadData}
              />
            )}

            {section === 'skills' && (
              <SkillsManager
                initialSkills={data.skills}
                supabase={supabase}
                onSaved={loadData}
              />
            )}

            {section === 'projects' && (
              <ProjectsManager
                initialProjects={data.projects}
                supabase={supabase}
                onSaved={loadData}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
