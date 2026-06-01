'use client'

import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Project } from '@/lib/supabase/types'
import ImageUpload from './ImageUpload'
import { useToast } from '@/components/ui/Toast'

const ACCENTS = ['green', 'amber', 'slate', 'teal', 'rust']
const STATUSES = ['● LIVE', '◐ IN DEV', '● INTERNAL', 'PROTOTYPE', '']
const FILTER_OPTIONS = ['product', 'mobile', 'tools', 'client']

interface ProjectsManagerProps {
  initialProjects: Project[]
  supabase: SupabaseClient<Database>
  onSaved: () => void
}

function StackInput({
  value,
  onChange,
}: {
  value: string[]
  onChange: (v: string[]) => void
}) {
  const [input, setInput] = useState('')

  function add() {
    const trimmed = input.trim()
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed])
    }
    setInput('')
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {value.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full bg-card-2 text-txt-dimmer border border-line"
        >
          {tech}
          <button
            onClick={() => onChange(value.filter((t) => t !== tech))}
            className="text-txt-dimmer hover:text-red-400 transition-colors ml-0.5"
            aria-label={`Remove ${tech}`}
          >
            ×
          </button>
        </span>
      ))}
      <input
        type="text"
        className="admin-input flex-1 min-w-24 text-xs py-1"
        placeholder="Add tech…"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add() } }}
        onBlur={add}
      />
    </div>
  )
}

export default function ProjectsManager({ initialProjects, supabase, onSaved }: ProjectsManagerProps) {
  const { toast } = useToast()
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [saving, setSaving] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  function update(index: number, updated: Project) {
    setProjects((prev) => prev.map((p, i) => (i === index ? updated : p)))
  }

  function remove(index: number) {
    setProjects((prev) => prev.filter((_, i) => i !== index))
  }

  function add() {
    const id = `new-${Date.now()}`
    const newProject: Project = {
      id,
      position: projects.length,
      title: 'New Project',
      category: '',
      description: '',
      status: null,
      accent: 'slate',
      stack: [],
      filters: [],
      image: null,
    }
    setProjects((prev) => [...prev, newProject])
    setExpanded(id)
  }

  function moveUp(i: number) {
    if (i === 0) return
    setProjects((prev) => {
      const arr = [...prev]
      ;[arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]
      return arr
    })
  }

  function moveDown(i: number) {
    if (i === projects.length - 1) return
    setProjects((prev) => {
      const arr = [...prev]
      ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
      return arr
    })
  }

  async function handleSave() {
    setSaving(true)
    try {
      const { error: delError } = await supabase.from('projects').delete().neq('id', 'x')
      if (delError) throw delError

      if (projects.length > 0) {
        const toInsert = projects.map((p, i) => {
          const isNew = p.id.startsWith('new-')
          return {
            ...(isNew ? {} : { id: p.id }),
            position: i,
            title: p.title,
            category: p.category,
            description: p.description,
            status: p.status,
            accent: p.accent,
            stack: p.stack ?? [],
            filters: p.filters ?? [],
            image: p.image,
          }
        })
        const { error: insError } = await supabase.from('projects').insert(toInsert)
        if (insError) throw insError
      }

      await fetch('/api/revalidate', { method: 'POST' })
      toast('Projects saved!', 'success')
      onSaved()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed'
      toast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-3">
      {projects.map((proj, i) => {
        const isOpen = expanded === proj.id
        return (
          <div key={proj.id} className="border border-line rounded-xl overflow-hidden">
            {/* Header row */}
            <div className="flex items-center gap-2 p-3 bg-card-2">
              <div className="flex flex-col gap-0.5">
                <button onClick={() => moveUp(i)} disabled={i === 0} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move up">▲</button>
                <button onClick={() => moveDown(i)} disabled={i === projects.length - 1} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move down">▼</button>
              </div>
              <button
                onClick={() => setExpanded(isOpen ? null : proj.id)}
                className="flex-1 text-left font-body text-sm text-txt truncate"
                aria-expanded={isOpen}
              >
                <span className="font-semibold">{proj.title}</span>
                {proj.category && <span className="text-txt-dimmer ml-2">· {proj.category}</span>}
              </button>
              {proj.status && (
                <span className="font-mono text-xs text-txt-dimmer">{proj.status}</span>
              )}
              <button
                onClick={() => remove(i)}
                className="flex-none px-2.5 py-1.5 rounded-xl border border-red-900/50 text-red-400 hover:border-red-500 transition-colors text-xs"
                aria-label="Delete project"
              >
                Delete
              </button>
            </div>

            {/* Expanded form */}
            {isOpen && (
              <div className="p-5 space-y-4 border-t border-line bg-card">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-body text-xs text-txt-dim mb-1.5">Title</label>
                    <input type="text" className="admin-input" value={proj.title} onChange={(e) => update(i, { ...proj, title: e.target.value })} />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-txt-dim mb-1.5">Category</label>
                    <input type="text" className="admin-input" placeholder="Zerall · Mobile" value={proj.category ?? ''} onChange={(e) => update(i, { ...proj, category: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-xs text-txt-dim mb-1.5">Description</label>
                  <textarea className="admin-input resize-none" rows={3} value={proj.description} onChange={(e) => update(i, { ...proj, description: e.target.value })} />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-body text-xs text-txt-dim mb-1.5">Status badge</label>
                    <select className="admin-input" value={proj.status ?? ''} onChange={(e) => update(i, { ...proj, status: e.target.value || null })}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s || '— None —'}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-body text-xs text-txt-dim mb-1.5">Accent colour</label>
                    <select className="admin-input" value={proj.accent ?? 'slate'} onChange={(e) => update(i, { ...proj, accent: e.target.value })}>
                      {ACCENTS.map((a) => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-body text-xs text-txt-dim mb-1.5">Tech stack (Enter or comma to add)</label>
                  <StackInput value={proj.stack ?? []} onChange={(v) => update(i, { ...proj, stack: v })} />
                </div>

                <div>
                  <label className="block font-body text-xs text-txt-dim mb-2">Filters</label>
                  <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.map((f) => (
                      <label key={f} className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={(proj.filters ?? []).includes(f)}
                          onChange={(e) => {
                            const current = proj.filters ?? []
                            const updated = e.target.checked
                              ? [...current, f]
                              : current.filter((x) => x !== f)
                            update(i, { ...proj, filters: updated })
                          }}
                          className="accent-green"
                          style={{ accentColor: '#2fe07f' }}
                        />
                        <span className="font-mono text-xs text-txt-dim">{f}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <ImageUpload
                  bucket="portfolio"
                  folder="projects"
                  currentUrl={proj.image}
                  supabase={supabase}
                  label="Project thumbnail"
                  entityId={proj.id.startsWith('new-') ? `proj-${Date.now()}` : proj.id}
                  onUploaded={(url) => update(i, { ...proj, image: url })}
                />
              </div>
            )}
          </div>
        )
      })}

      <button onClick={add} className="font-body text-sm text-green hover:text-green-deep transition-colors">
        + Add project
      </button>

      <div className="pt-2 border-t border-line">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save all projects'}
        </button>
      </div>
    </div>
  )
}
