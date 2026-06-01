'use client'

import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Stat } from '@/lib/supabase/types'
import { useToast } from '@/components/ui/Toast'

interface StatsManagerProps {
  initialStats: Stat[]
  supabase: SupabaseClient<Database>
  onSaved: () => void
}

function StatRow({
  stat,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: {
  stat: Stat
  onChange: (updated: Stat) => void
  onDelete: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  isFirst: boolean
  isLast: boolean
}) {
  return (
    <div className="flex items-center gap-2 p-3 bg-card-2 border border-line rounded-xl">
      <div className="flex flex-col gap-1">
        <button onClick={onMoveUp} disabled={isFirst} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move up">▲</button>
        <button onClick={onMoveDown} disabled={isLast} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs" aria-label="Move down">▼</button>
      </div>
      <select
        value={stat.kind}
        onChange={(e) => onChange({ ...stat, kind: e.target.value as Stat['kind'] })}
        className="admin-input flex-none w-28 text-xs"
        aria-label="Stat kind"
      >
        <option value="badge">Badge</option>
        <option value="counter">Counter</option>
      </select>
      <input
        type="text"
        className="admin-input flex-none w-20"
        placeholder="10+"
        value={stat.value}
        onChange={(e) => onChange({ ...stat, value: e.target.value })}
        aria-label="Stat value"
      />
      <input
        type="text"
        className="admin-input flex-1"
        placeholder="Apps shipped"
        value={stat.caption}
        onChange={(e) => onChange({ ...stat, caption: e.target.value })}
        aria-label="Stat caption"
      />
      <button
        onClick={onDelete}
        className="flex-none px-3 py-2 rounded-xl border border-red-900/50 text-red-400 hover:border-red-500 transition-colors text-sm"
        aria-label="Delete stat"
      >
        ✕
      </button>
    </div>
  )
}

export default function StatsManager({ initialStats, supabase, onSaved }: StatsManagerProps) {
  const { toast } = useToast()
  const [stats, setStats] = useState<Stat[]>(initialStats)
  const [saving, setSaving] = useState(false)

  function addStat() {
    const newStat: Stat = {
      id: `new-${Date.now()}`,
      kind: 'counter',
      position: stats.length,
      value: '',
      caption: '',
    }
    setStats((prev) => [...prev, newStat])
  }

  function updateStat(index: number, updated: Stat) {
    setStats((prev) => prev.map((s, i) => (i === index ? updated : s)))
  }

  function deleteStat(index: number) {
    setStats((prev) => prev.filter((_, i) => i !== index))
  }

  function moveUp(index: number) {
    if (index === 0) return
    setStats((prev) => {
      const arr = [...prev]
      ;[arr[index - 1], arr[index]] = [arr[index], arr[index - 1]]
      return arr
    })
  }

  function moveDown(index: number) {
    if (index === stats.length - 1) return
    setStats((prev) => {
      const arr = [...prev]
      ;[arr[index], arr[index + 1]] = [arr[index + 1], arr[index]]
      return arr
    })
  }

  async function handleSave() {
    setSaving(true)
    try {
      // Delete all and re-insert for simplicity
      const { error: delError } = await supabase.from('stats').delete().neq('id', 'x')
      if (delError) throw delError

      const toInsert = stats.map((s, i) => ({
        id: s.id.startsWith('new-') ? undefined : s.id,
        kind: s.kind,
        position: i,
        value: s.value,
        caption: s.caption,
      }))

      if (toInsert.length > 0) {
        const { error: insError } = await supabase.from('stats').insert(
          toInsert.map((s) => {
            const { id, ...rest } = s
            return id ? { id, ...rest } : rest
          })
        )
        if (insError) throw insError
      }

      await fetch('/api/revalidate', { method: 'POST' })
      toast('Stats saved!', 'success')
      onSaved()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed'
      toast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  const badges = stats.filter((s) => s.kind === 'badge')
  const counters = stats.filter((s) => s.kind === 'counter')

  return (
    <div className="space-y-6">
      <div>
        <p className="font-body text-xs text-txt-dimmer mb-3 uppercase tracking-widest font-mono">
          Hero badges ({badges.length}/3 recommended)
        </p>
        <div className="space-y-2">
          {stats.map((stat, i) =>
            stat.kind === 'badge' ? (
              <StatRow
                key={stat.id}
                stat={stat}
                onChange={(u) => updateStat(i, u)}
                onDelete={() => deleteStat(i)}
                onMoveUp={() => moveUp(i)}
                onMoveDown={() => moveDown(i)}
                isFirst={i === 0}
                isLast={i === stats.length - 1}
              />
            ) : null
          )}
        </div>
      </div>

      <div>
        <p className="font-body text-xs text-txt-dimmer mb-3 uppercase tracking-widest font-mono">
          About counters ({counters.length})
        </p>
        <div className="space-y-2">
          {stats.map((stat, i) =>
            stat.kind === 'counter' ? (
              <StatRow
                key={stat.id}
                stat={stat}
                onChange={(u) => updateStat(i, u)}
                onDelete={() => deleteStat(i)}
                onMoveUp={() => moveUp(i)}
                onMoveDown={() => moveDown(i)}
                isFirst={i === 0}
                isLast={i === stats.length - 1}
              />
            ) : null
          )}
        </div>
      </div>

      <button
        onClick={addStat}
        className="font-body text-sm text-green hover:text-green-deep transition-colors"
      >
        + Add stat
      </button>

      <div className="pt-2 border-t border-line">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save stats'}
        </button>
      </div>
    </div>
  )
}
