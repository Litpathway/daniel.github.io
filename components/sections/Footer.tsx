import type { Profile } from '@/lib/supabase/types'

export default function Footer({ profile }: { profile: Profile }) {
  const socials = profile.socials ?? []
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line" aria-label="Site footer">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#home"
          className="font-display font-700 text-lg text-txt tracking-tight hover:text-green transition-colors"
          aria-label="Back to top"
        >
          <span className="text-green">/</span>
          {profile.name.split(' ')[0].toLowerCase()}
        </a>

        {/* Socials */}
        {socials.length > 0 && (
          <ul className="flex items-center gap-4" role="list" aria-label="Social links">
            {socials.map((social) => (
              <li key={social.url}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-txt-dim hover:text-green transition-colors"
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Copyright */}
        <p className="font-body text-sm text-txt-dimmer">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  )
}
