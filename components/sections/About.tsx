import Image from 'next/image'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import CountUp from '@/components/ui/CountUp'
import type { Profile, Stat } from '@/lib/supabase/types'

interface AboutProps {
  profile: Profile
  counters: Stat[]
}

function AboutAvatar() {
  return (
    <div
      className="w-full h-full rounded-2xl flex items-center justify-center text-7xl font-display font-800 text-amber/15 select-none"
      style={{
        background: 'linear-gradient(135deg, #1a1408 0%, #241b0a 50%, #1a1206 100%)',
      }}
    >
      D
    </div>
  )
}

export default function About({ profile, counters }: AboutProps) {
  return (
    <section id="about" className="bg-bg-2 py-24" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <RevealOnScroll>
          <p className="font-mono text-sm text-green mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-2" />
            {profile.about_eyebrow ?? 'About me'}
          </p>
          <h2
            id="about-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-txt mb-12 max-w-2xl leading-tight"
          >
            {profile.about_title ?? 'A builder who ships, not just plans.'}
          </h2>
        </RevealOnScroll>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text */}
          <RevealOnScroll delay={100}>
            <div className="space-y-6">
              {profile.about_p1 && (
                <p className="font-body text-txt-dim text-base leading-relaxed">
                  {profile.about_p1}
                </p>
              )}
              {profile.about_p2_title && (
                <p className="font-mono text-sm text-txt-dimmer uppercase tracking-widest">
                  {profile.about_p2_title}
                </p>
              )}
              {profile.about_p2 && (
                <p className="font-body text-txt-dim text-base leading-relaxed">
                  {profile.about_p2}
                </p>
              )}

              {/* Contact */}
              {profile.contact_line && (
                <p className="font-mono text-sm text-green/80 border-t border-line pt-4 mt-2">
                  {profile.contact_line}
                </p>
              )}

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors"
                  >
                    Get in touch
                  </a>
                )}
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line text-txt font-body font-semibold text-sm hover:border-green hover:text-green transition-colors"
                >
                  View projects
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Portrait */}
          <RevealOnScroll delay={200}>
            <div
              className="relative w-full max-w-sm mx-auto lg:mx-0 aspect-[4/5] rounded-2xl overflow-hidden border border-line/50"
              style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}
            >
              {profile.about_image ? (
                <Image
                  src={profile.about_image}
                  alt={`${profile.name} — about photo`}
                  fill
                  className="object-cover"
                />
              ) : (
                <AboutAvatar />
              )}
            </div>
          </RevealOnScroll>
        </div>

        {/* Stat counters */}
        {counters.length > 0 && (
          <RevealOnScroll delay={150} className="mt-16">
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              role="list"
              aria-label="Key statistics"
            >
              {counters.map((stat, i) => (
                <div
                  key={stat.id}
                  className="bg-card border border-line rounded-xl p-5 hover:border-green/40 transition-colors"
                  role="listitem"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <p className="font-display font-800 text-3xl text-green leading-none mb-1">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="font-body text-sm text-txt-dim leading-snug">
                    {stat.caption}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  )
}
