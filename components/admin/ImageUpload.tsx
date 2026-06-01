'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase/types'

interface ImageUploadProps {
  bucket: string
  folder: string
  currentUrl: string | null
  onUploaded: (url: string) => void
  supabase: SupabaseClient<Database>
  label?: string
  entityId?: string
}

const MAX_SIZE = 4 * 1024 * 1024 // 4 MB

export default function ImageUpload({
  bucket,
  folder,
  currentUrl,
  onUploaded,
  supabase,
  label = 'Image',
  entityId,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentUrl)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    setError('')

    if (!file.type.startsWith('image/')) {
      setError('Only image files are accepted.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('Image must be under 4 MB.')
      return
    }

    // Local preview
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(file)

    setUploading(true)
    try {
      const ext = file.name.split('.').pop() ?? 'webp'
      const id = entityId ?? Math.random().toString(36).slice(2)
      const path = `${folder}/${id}-${Date.now()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(path, file, { upsert: true, contentType: file.type })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from(bucket).getPublicUrl(path)
      onUploaded(data.publicUrl)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      setError(msg)
    } finally {
      setUploading(false)
    }
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div>
      <p className="font-body text-sm font-medium text-txt-dim mb-2">{label}</p>

      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="relative group cursor-pointer border-2 border-dashed border-line rounded-xl overflow-hidden hover:border-green/50 transition-colors"
        style={{ minHeight: 140 }}
        role="button"
        tabIndex={0}
        aria-label={`Upload ${label}`}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click() }}
      >
        {preview ? (
          <div className="relative w-full h-36">
            <Image
              src={preview}
              alt={label}
              fill
              className="object-cover"
              unoptimized={preview.startsWith('data:')}
            />
            <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="font-body text-sm text-green font-medium">
                {uploading ? 'Uploading…' : 'Replace image'}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-36 gap-2 text-txt-dimmer group-hover:text-txt-dim transition-colors">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 4v13M9 8l5-5 5 5M4 20v2a2 2 0 002 2h16a2 2 0 002-2v-2" />
            </svg>
            <p className="font-body text-sm">
              {uploading ? 'Uploading…' : 'Drop image here or click to upload'}
            </p>
            <p className="font-mono text-xs text-txt-dimmer">PNG, JPG, WebP · max 4 MB</p>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
        aria-hidden="true"
      />

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400 font-body">
          {error}
        </p>
      )}
    </div>
  )
}
