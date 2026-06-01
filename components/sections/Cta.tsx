import RevealOnScroll from '@/components/ui/RevealOnScroll'
import type { Profile } from '@/lib/supabase/types'

export default function Cta({ profile }: { profile: Profile }) {
  return (
    <section id="cta" className="py-24" aria-labelledby="cta-heading">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <div
            className="relative overflow-hidden rounded-[20px] bg-green px-8 sm:px-14 py-16 sm:py-20 text-center dot-grid"
          >
            {/* Inner glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,255,255,0.12) 0%, transparent 70%)',
              }}
            />

            {/* Decorative corner hexagons */}
            <svg
              className="absolute -top-4 -left-4 opacity-20 pointer-events-none"
              width="120" height="120" viewBox="0 0 120 120"
              aria-hidden="true"
            >
              <polygon points="60,5 105,30 105,80 60,105 15,80 15,30" fill="none" stroke="#06120b" strokeWidth="1" />
              <polygon points="60,20 90,37 90,73 60,90 30,73 30,37" fill="none" stroke="#06120b" strokeWidth="0.5" />
            </svg>
            <svg
              className="absolute -bottom-4 -right-4 opacity-20 pointer-events-none"
              width="120" height="120" viewBox="0 0 120 120"
              aria-hidden="true"
            >
              <polygon points="60,5 105,30 105,80 60,105 15,80 15,30" fill="none" stroke="#06120b" strokeWidth="1" />
            </svg>

            <div className="relative">
              {profile.cta_title && (
                <h2
                  id="cta-heading"
                  className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-on-green mb-5 leading-tight"
                >
                  {profile.cta_title}
                </h2>
              )}
              {profile.cta_body && (
                <p className="font-body text-on-green/70 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                  {profile.cta_body}
                </p>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-on-green text-green font-body font-700 text-base hover:bg-on-green/90 active:scale-95 transition-all shadow-lg"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="16" height="12" rx="2" />
                    <path d="M1 7l8 5 8-5" />
                  </svg>
                  {profile.email}
                </a>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
