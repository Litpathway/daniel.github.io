'use client'

import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Service } from '@/lib/supabase/types'
import { useToast } from '@/components/ui/Toast'

interface ServicesManagerProps {
  initialServices: Service[]
  supabase: SupabaseClient<Database>
  onSaved: () => void
}

export default function ServicesManager({
  initialServices,
  supabase,
  onSaved,
}: ServicesManagerProps) {
  const { toast } = useToast()
  const [services, setServices] = useState<Service[]>(initialServices)
  const [saving, setSaving] = useState(false)

  function updateService(index: number, updated: Service) {
    setServices((prev) => prev.map((s, i) => (i === index ? updated : s)))
  }

  function deleteService(index: number) {
    setServices((prev) => prev.filter((_, i) => i !== index))
  }

  function addService() {
    const newService: Service = {
      id: `new-${Date.now()}`,
      position: services.length,
      tag: '',
      title: '',
      description: '',
      featured: false,
    }
    setServices((prev) => [...prev, newService])
  }

  function moveUp(index: number) {
    if (index === 0) return
    setServices((prev) => {
      const arr = [...prev]
      ;[arr[index - 1], arr[index]] = [arr[index], arr[index - 1]]
      return arr
    })
  }

  function moveDown(index: number) {
    if (index === services.length - 1) return
    setServices((prev) => {
      const arr = [...prev]
      ;[arr[index], arr[index + 1]] = [arr[index + 1], arr[index]]
      return arr
    })
  }

  async function handleSave() {
    setSaving(true)
    try {
      const { error: delError } = await supabase.from('services').delete().neq('id', 'x')
      if (delError) throw delError

      if (services.length > 0) {
        const toInsert = services.map((s, i) => {
          const isNew = s.id.startsWith('new-')
          return {
            ...(isNew ? {} : { id: s.id }),
            position: i,
            tag: s.tag,
            title: s.title,
            description: s.description,
            featured: s.featured,
          }
        })
        const { error: insError } = await supabase.from('services').insert(toInsert)
        if (insError) throw insError
      }

      await fetch('/api/revalidate', { method: 'POST' })
      toast('Services saved!', 'success')
      onSaved()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed'
      toast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      {services.map((svc, i) => (
        <div key={svc.id} className="p-5 bg-card-2 border border-line rounded-xl space-y-4">
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button onClick={() => moveUp(i)} disabled={i === 0} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs px-2 py-1 border border-line rounded-lg" aria-label="Move up">▲</button>
              <button onClick={() => moveDown(i)} disabled={i === services.length - 1} className="text-txt-dimmer hover:text-txt disabled:opacity-30 text-xs px-2 py-1 border border-line rounded-lg" aria-label="Move down">▼</button>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={svc.featured === true}
                  onChange={(e) => updateService(i, { ...svc, featured: e.target.checked })}
                  className="accent-green"
                />
                <span className="font-mono text-xs text-green">Featured</span>
              </label>
              <button
                onClick={() => deleteService(i)}
                className="text-xs px-3 py-1.5 rounded-xl border border-red-900/50 text-red-400 hover:border-red-500 transition-colors"
                aria-label="Delete service"
              >
                Delete
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-body text-xs text-txt-dim mb-1.5">Tag</label>
              <input
                type="text"
                className="admin-input"
                placeholder="Primary craft"
                value={svc.tag ?? ''}
                onChange={(e) => updateService(i, { ...svc, tag: e.target.value })}
              />
            </div>
            <div>
              <label className="block font-body text-xs text-txt-dim mb-1.5">Title</label>
              <input
                type="text"
                className="admin-input"
                placeholder="Mobile App Development"
                value={svc.title}
                onChange={(e) => updateService(i, { ...svc, title: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block font-body text-xs text-txt-dim mb-1.5">Description</label>
            <textarea
              className="admin-input resize-none"
              rows={3}
              placeholder="Service description…"
              value={svc.description}
              onChange={(e) => updateService(i, { ...svc, description: e.target.value })}
            />
          </div>
        </div>
      ))}

      <button
        onClick={addService}
        className="font-body text-sm text-green hover:text-green-deep transition-colors"
      >
        + Add service
      </button>

      <div className="pt-2 border-t border-line">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save services'}
        </button>
      </div>
    </div>
  )
}
