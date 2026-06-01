'use client'

import { useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Profile, SocialLink } from '@/lib/supabase/types'
import ImageUpload from './ImageUpload'
import { useToast } from '@/components/ui/Toast'

interface ProfileFormProps {
  initialData: Profile
  supabase: SupabaseClient<Database>
  onSaved: () => void
}

export default function ProfileForm({ initialData, supabase, onSaved }: ProfileFormProps) {
  const { toast } = useToast()
  const [data, setData] = useState<Profile>(initialData)
  const [saving, setSaving] = useState(false)

  function set(key: keyof Profile, value: Profile[keyof Profile]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function setSocial(index: number, field: keyof SocialLink, value: string) {
    const updated = [...(data.socials ?? [])]
    updated[index] = { ...updated[index], [field]: value }
    setData((prev) => ({ ...prev, socials: updated }))
  }

  function addSocial() {
    setData((prev) => ({
      ...prev,
      socials: [...(prev.socials ?? []), { label: '', url: '' }],
    }))
  }

  function removeSocial(i: number) {
    setData((prev) => ({
      ...prev,
      socials: (prev.socials ?? []).filter((_, idx) => idx !== i),
    }))
  }

  async function handleSave() {
    setSaving(true)
    try {
      const { error } = await supabase
        .from('profile')
        .upsert({ ...data, id: 1 })

      if (error) throw error

      await fetch('/api/revalidate', { method: 'POST' })
      toast('Profile saved!', 'success')
      onSaved()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed'
      toast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  const field = (
    label: string,
    key: keyof Profile,
    type: 'text' | 'email' | 'url' | 'textarea' = 'text',
    placeholder = ''
  ) => (
    <div>
      <label htmlFor={`profile-${key}`} className="block font-body text-sm font-medium text-txt-dim mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={`profile-${key}`}
          className="admin-input resize-none"
          rows={3}
          placeholder={placeholder}
          value={(data[key] as string) ?? ''}
          onChange={(e) => set(key, e.target.value)}
        />
      ) : (
        <input
          id={`profile-${key}`}
          type={type}
          className="admin-input"
          placeholder={placeholder}
          value={(data[key] as string) ?? ''}
          onChange={(e) => set(key, e.target.value)}
        />
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {field('Name', 'name', 'text', 'Daniel Bolu')}
      {field('Eyebrow line', 'eyebrow', 'text', "Hello, I'm Daniel — based in Lagos")}
      {field('Role HTML', 'role_html', 'textarea', 'Flutter Developer & <u>Founder</u>.')}
      {field('Intro paragraph', 'intro', 'textarea', 'I design and ship...')}
      {field('About eyebrow', 'about_eyebrow', 'text', 'About me')}
      {field('About title', 'about_title', 'text', 'A builder who ships...')}
      {field('About paragraph 1', 'about_p1', 'textarea')}
      {field('About p2 heading', 'about_p2_title', 'text', "What I've learned:")}
      {field('About paragraph 2', 'about_p2', 'textarea')}
      {field('Contact line', 'contact_line', 'text', 'daniel@zerall.co · @bolu_niel')}
      {field('Email', 'email', 'email', 'daniel@zerall.co')}
      {field('CV URL', 'cv_url', 'url', 'https://...')}
      {field('CTA title', 'cta_title', 'text', "Let's build something that ships.")}
      {field('CTA body', 'cta_body', 'textarea')}

      {/* Images */}
      <div className="grid sm:grid-cols-2 gap-6">
        <ImageUpload
          bucket="portfolio"
          folder="hero"
          currentUrl={data.hero_image}
          supabase={supabase}
          label="Hero portrait"
          entityId="hero-main"
          onUploaded={(url) => set('hero_image', url)}
        />
        <ImageUpload
          bucket="portfolio"
          folder="about"
          currentUrl={data.about_image}
          supabase={supabase}
          label="About portrait"
          entityId="about-main"
          onUploaded={(url) => set('about_image', url)}
        />
      </div>

      {/* Socials */}
      <div>
        <p className="font-body text-sm font-medium text-txt-dim mb-3">Social links</p>
        <div className="space-y-3">
          {(data.socials ?? []).map((social, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                className="admin-input flex-none w-28"
                placeholder="Label"
                value={social.label}
                onChange={(e) => setSocial(i, 'label', e.target.value)}
                aria-label={`Social ${i + 1} label`}
              />
              <input
                type="url"
                className="admin-input flex-1"
                placeholder="https://..."
                value={social.url}
                onChange={(e) => setSocial(i, 'url', e.target.value)}
                aria-label={`Social ${i + 1} URL`}
              />
              <button
                onClick={() => removeSocial(i)}
                className="px-3 py-2 rounded-xl border border-red-900/50 text-red-400 hover:border-red-500 hover:text-red-300 transition-colors text-sm"
                aria-label={`Remove social ${i + 1}`}
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={addSocial}
            className="font-body text-sm text-green hover:text-green-deep transition-colors"
          >
            + Add social link
          </button>
        </div>
      </div>

      <div className="pt-2 border-t border-line">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save profile'}
        </button>
      </div>
    </div>
  )
}
