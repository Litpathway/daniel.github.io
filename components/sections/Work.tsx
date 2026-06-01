'use client'

import { useState } from 'react'
import Image from 'next/image'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import type { Project } from '@/lib/supabase/types'

interface WorkProps {
  projects: Project[]
}

const FILTER_TABS: { label: string; value: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'SaaS', value: 'product' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Tools', value: 'tools' },
  { label: 'Client Work', value: 'client' },
]

const ACCENT_GRADIENTS: Record<string, string> = {
  green: 'linear-gradient(135deg, #0a2016 0%, #152a1c 100%)',
  amber: 'linear-gradient(135deg, #2a1e08 0%, #251a05 100%)',
  slate: 'linear-gradient(135deg, #141c2a 0%, #0e1520 100%)',
  teal:  'linear-gradient(135deg, #08201e 0%, #051515 100%)',
  rust:  'linear-gradient(135deg, #2a0f0a 0%, #1e0806 100%)',
}

const ACCENT_TEXT: Record<string, string> = {
  green: '#2fe07f',
  amber: '#e6b54f',
  slate: '#939aa6',
  teal:  '#2dd4bf',
  rust:  '#f97316',
}

const STATUS_STYLES: Record<string, string> = {
  '● LIVE':     'text-green bg-green/10 border-green/20',
  '◐ IN DEV':   'text-amber bg-amber/10 border-amber/20',
  '● INTERNAL': 'text-txt-dim bg-card-2 border-line',
  'PROTOTYPE':  'text-txt-dimmer bg-card-2 border-line',
}

function ProjectThumbnail({ project }: { project: Project }) {
  const accent = project.accent ?? 'slate'
  const gradient = ACCENT_GRADIENTS[accent] ?? ACCENT_GRADIENTS.slate
  const textColor = ACCENT_TEXT[accent] ?? '#939aa6'

  return (
    <div
      className="relative aspect-[16/10] rounded-t-xl overflow-hidden"
      style={{ background: gradient }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display font-800 text-8xl select-none opacity-20"
            style={{ color: textColor }}
          >
            {project.title.charAt(0)}
          </span>
        </div>
      )}

      {/* Status badge on thumbnail */}
      {project.status && (
        <div className="absolute top-3 left-3">
          <span
            className={`font-mono text-xs px-2.5 py-1 rounded-full border ${
              STATUS_STYLES[project.status] ?? STATUS_STYLES['PROTOTYPE']
            }`}
          >
            {project.status}
          </span>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = project.accent ?? 'slate'
  const textColor = ACCENT_TEXT[accent] ?? '#939aa6'

  return (
    <RevealOnScroll delay={(index % 3) * 80}>
      <article className="bg-card border border-line rounded-xl overflow-hidden group hover:-translate-y-1.5 hover:border-green/50 hover:shadow-[0_20px_56px_rgba(0,0,0,0.4)] transition-all duration-300">
        <ProjectThumbnail project={project} />

        <div className="p-5">
          {project.category && (
            <p
              className="font-mono text-xs mb-2"
              style={{ color: textColor }}
            >
              {project.category}
            </p>
          )}
          <h3 className="font-display font-700 text-lg text-txt mb-2 group-hover:text-green transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="font-body text-sm text-txt-dim leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Stack chips */}
          {project.stack && project.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5" role="list" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-full bg-card-2 text-txt-dimmer border border-line"
                  role="listitem"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </RevealOnScroll>
  )
}

export default function Work({ projects }: WorkProps) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) =>
          p.filters?.includes(activeFilter)
        )

  return (
    <section id="work" className="py-24" aria-labelledby="work-heading">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm text-green mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-2" />
            Selected work
          </p>
          <h2
            id="work-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-txt mb-8 max-w-xl leading-tight"
          >
            Things I&#39;ve built and shipped.
          </h2>
        </RevealOnScroll>

        {/* Filter tabs */}
        <RevealOnScroll delay={100}>
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={activeFilter === tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`px-4 py-2 rounded-full font-body font-medium text-sm transition-all ${
                  activeFilter === tab.value
                    ? 'bg-green text-on-green'
                    : 'bg-card border border-line text-txt-dim hover:text-txt hover:border-green/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Project grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="tabpanel"
          aria-label={`Projects: ${FILTER_TABS.find((t) => t.value === activeFilter)?.label}`}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="font-body text-txt-dimmer text-sm text-center py-16">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  )
}
