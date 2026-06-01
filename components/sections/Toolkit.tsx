import RevealOnScroll from '@/components/ui/RevealOnScroll'
import SkillBar from '@/components/ui/SkillBar'
import type { Skill } from '@/lib/supabase/types'

const LEVEL_COLOR: Record<string, string> = {
  Expert:    '#2fe07f',
  Advanced:  '#2fe07f',
  Proficient:'#e6b54f',
}

export default function Toolkit({ skills }: { skills: Skill[] }) {
  return (
    <section id="toolkit" className="bg-bg-2 py-24" aria-labelledby="toolkit-heading">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm text-green mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-2" />
            Toolkit
          </p>
          <h2
            id="toolkit-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-txt mb-12 max-w-xl leading-tight"
          >
            Tools I reach for first.
          </h2>
        </RevealOnScroll>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          {skills.map((skill, i) => {
            const barColor = LEVEL_COLOR[skill.level ?? 'Proficient'] ?? '#2fe07f'
            return (
              <RevealOnScroll key={skill.id} delay={i * 60}>
                <div className="bg-card border border-line rounded-xl p-5 hover:border-green/40 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-body font-semibold text-sm text-txt">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded-full"
                        style={{
                          color: barColor,
                          background: barColor + '1a',
                          border: `1px solid ${barColor}33`,
                        }}
                      >
                        {skill.level}
                      </span>
                      <span className="font-mono text-xs text-txt-dimmer">{skill.percent}%</span>
                    </div>
                  </div>
                  <SkillBar percent={skill.percent} color={barColor} />
                </div>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
}
