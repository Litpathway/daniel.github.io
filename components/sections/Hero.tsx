import Image from 'next/image'
import type { Profile, Stat } from '@/lib/supabase/types'

interface HeroProps {
  profile: Profile
  badges: Stat[]
}

function GradientAvatar() {
  return (
    <div
      className="w-full h-full rounded-2xl flex items-center justify-center text-8xl font-display font-800 text-green/20 select-none"
      style={{
        background: 'linear-gradient(135deg, #0d2016 0%, #152a1c 50%, #0a1a10 100%)',
      }}
    >
      D
    </div>
  )
}

function HexDecorations() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <polygon
        points="320,40 360,20 400,40 400,80 360,100 320,80"
        className="hex-outline"
        style={{ stroke: 'rgba(47,224,127,0.08)' }}
        fill="none"
        strokeWidth="1"
      />
      <polygon
        points="60,180 100,160 140,180 140,220 100,240 60,220"
        className="hex-outline"
        style={{ stroke: 'rgba(47,224,127,0.05)' }}
        fill="none"
        strokeWidth="1"
      />
      <polygon
        points="440,220 490,195 540,220 540,270 490,295 440,270"
        className="hex-outline"
        style={{ stroke: 'rgba(47,224,127,0.04)' }}
        fill="none"
        strokeWidth="1"
      />
    </svg>
  )
}

export default function Hero({ profile, badges }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      aria-labelledby="hero-headline"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 20% 50%, rgba(47,224,127,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Hex decorations (viewport-relative) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <HexDecorations />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left — text */}
          <div>
            {/* Eyebrow */}
            {profile.eyebrow && (
              <p
                className="hero-rise hero-rise-1 font-mono text-sm text-green mb-5 flex items-center gap-2"
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-green"
                  style={{ boxShadow: '0 0 6px #2fe07f' }}
                />
                {profile.eyebrow}
              </p>
            )}

            {/* Headline */}
            <h1
              id="hero-headline"
              className="hero-rise hero-rise-2 font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-txt leading-[1.08] tracking-tight mb-6"
              dangerouslySetInnerHTML={{ __html: profile.role_html ?? 'Flutter Developer & Founder.' }}
            />

            {/* Intro */}
            {profile.intro && (
              <p className="hero-rise hero-rise-3 font-body text-txt-dim text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
                {profile.intro}
              </p>
            )}

            {/* CTAs */}
            <div className="hero-rise hero-rise-4 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-green text-on-green font-body font-semibold text-sm hover:bg-green-deep transition-colors active:scale-95"
              >
                View my work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 7h9M7.5 3l4 4-4 4" />
                </svg>
              </a>
              {profile.cv_url && (
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-line text-txt font-body font-semibold text-sm hover:border-green hover:text-green transition-colors active:scale-95"
                >
                  Download CV
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 2v7M4 7l3 3 3-3M2 11h10" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Right — portrait + floating badges */}
          <div className="hero-rise hero-rise-5 relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[28rem]">
              {/* Portrait */}
              <div
                className="absolute inset-0 rounded-2xl overflow-hidden border border-line/50"
                style={{
                  boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(47,224,127,0.06)',
                }}
              >
                {profile.hero_image ? (
                  <Image
                    src={profile.hero_image}
                    alt={`${profile.name} portrait`}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <GradientAvatar />
                )}
              </div>

              {/* Floating stat badges */}
              {badges.map((badge, i) => {
                const positions = [
                  'top-6 -left-14',
                  'bottom-16 -left-12',
                  '-right-10 top-1/2 -translate-y-1/2',
                ]
                const floatClass = [
                  'float-badge-1',
                  'float-badge-2',
                  'float-badge-3',
                ]
                const animStyle = {
                  animation: `${['float-badge-1','float-badge-2','float-badge-3'][i]} ${['3.2s','4s','3.6s'][i]} ease-in-out infinite`,
                  animationDelay: `${i * 0.4}s`,
                }
                return (
                  <div
                    key={badge.id}
                    className={`absolute ${positions[i] ?? ''} bg-card/90 backdrop-blur-md border border-line rounded-xl px-4 py-3 min-w-[100px] shadow-xl`}
                    style={animStyle}
                    aria-label={`${badge.value} ${badge.caption}`}
                    aria-hidden={i >= 3}
                  >
                    <p className="font-display font-700 text-xl text-green leading-none">{badge.value}</p>
                    <p className="font-body text-xs text-txt-dim mt-0.5 leading-tight">{badge.caption}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
