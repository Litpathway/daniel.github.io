'use client'

import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Skill } from '@/lib/supabase/types'
import { useToast } from '@/components/ui/Toast'

const LEVELS = ['Expert', 'Advanced', 'Proficient', 'Learning']

interface SkillsManagerProps {
  initialSkills: Skill[]
  supabase: SupabaseClient<Database>
  onSaved: () => void
}

export default function SkillsManager({ initialSkills, supabase, onSaved }: SkillsManagerProps) {
  const { toast } = useToast()
  const [skills, setSkills] = useState<Skill[]>(initialSkills)
  const [saving, setSaving] = useState(false)

  function update(index: number, updated: Skill) {
    setSkills((prev) => prev.map((s, i) => (i === index ? updated : s)))
  }

  function remove(index: number) {
    setSkills((prev) => prev.filter((_, i) => i !== index))
  }

  function add() {
    setSkills((prev) => [
      ...prev,
      { id: `new-${Date.now()}`, position: prev.length, name: '', level: 'Proficient', percent: 70 },
    ])
  }

  function moveUp(i: number) {
    if (i === 0) return
    setSkills((prev) => {
      const arr = [...prev]
      ;[arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]
      return arr
    })
  }

  function moveDown(i: number) {
    if (i === skills.length - 1) return
    setSkills((prev) => {
      const arr = [...prev]
      ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
      return arr
    })
  }

  async function handleSave() {
    setSaving(true)
    try {
      const { error: delError } = await supabase.from('skills').delete().neq('id', 'x')
      if (delError) throw delError

      if (skills.length > 0) {
        const toInsert = skills.map((s, i) => {
          const isNew = s.id.startsWith('new-')
          return {
            ...(isNew ? {} : { id: s.id }),
            position: i,
            name: s.name,
            level: s.level,
            percent: s.percent,
          }
        })
        const { error: insError } = await supabase.from('skills').insert(toInsert)
        if (insError) throw insError
      }

      await fetch('/api/revalidate', { method: 'POST' })
      toast('Skills saved!', 'success')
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
      {skills.map((skill, i) => (
        <div key={skill.id} className="flex items-center gap-2 p-3 bg-card-2 border border-line rounded-xl">
          <div className="flex flex-col gap-1">
            <button onClick={() => moveUp(i)} disabled={i === 0} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move up">▲</button>
            <button onClick={() => moveDown(i)} disabled={i === skills.length - 1} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move down">▼</button>
          </div>

          <input
            type="text"
            className="admin-input flex-1 min-w-0"
            placeholder="Skill name"
            value={skill.name}
            onChange={(e) => update(i, { ...skill, name: e.target.value })}
            aria-label="Skill name"
          />

          <select
            className="admin-input flex-none w-32"
            value={skill.level ?? 'Proficient'}
            onChange={(e) => update(i, { ...skill, level: e.target.value })}
            aria-label="Skill level"
          >
            {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>

          <div className="flex items-center gap-2 flex-none w-36">
            <input
              type="range"
              min={10}
              max={100}
              step={1}
              value={skill.percent}
              onChange={(e) => update(i, { ...skill, percent: Number(e.target.value) })}
              className="flex-1 accent-green h-1"
              aria-label={`${skill.name} percent`}
              style={{ accentColor: '#2fe07f' }}
            />
            <span className="font-mono text-xs text-txt-dimmer w-8 text-right">{skill.percent}%</span>
          </div>

          <button
            onClick={() => remove(i)}
            className="flex-none px-3 py-2 rounded-xl border border-red-900/50 text-red-400 hover:border-red-500 transition-colors text-sm"
            aria-label="Delete skill"
          >
            ✕
          </button>
        </div>
      ))}

      <button onClick={add} className="font-body text-sm text-green hover:text-green-deep transition-colors">
        + Add skill
      </button>

      <div className="pt-2 border-t border-line">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save skills'}
        </button>
      </div>
    </div>
  )
}
