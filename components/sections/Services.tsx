import RevealOnScroll from '@/components/ui/RevealOnScroll'
import type { Service } from '@/lib/supabase/types'

interface ServicesProps {
  services: Service[]
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const isFeatured = service.featured === true

  if (isFeatured) {
    return (
      <RevealOnScroll delay={index * 80}>
        <div className="relative bg-green rounded-[20px] p-8 h-full flex flex-col overflow-hidden group">
          {/* Glow effect */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[20px]"
            style={{
              background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 70%)',
            }}
          />
          {service.tag && (
            <span className="font-mono text-xs text-on-green/60 mb-6 tracking-widest uppercase">
              {service.tag}
            </span>
          )}
          <h3 className="font-display font-700 text-2xl text-on-green mb-4 leading-tight">
            {service.title}
          </h3>
          <p className="font-body text-on-green/70 text-sm leading-relaxed flex-1">
            {service.description}
          </p>
          <div className="mt-8 flex items-center gap-2 text-on-green/80">
            <span className="font-body font-semibold text-sm">Primary craft</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </div>
        </div>
      </RevealOnScroll>
    )
  }

  return (
    <RevealOnScroll delay={index * 80}>
      <div className="bg-card border border-line rounded-[20px] p-8 h-full flex flex-col group hover:-translate-y-1.5 hover:border-green/50 hover:shadow-[0_16px_48px_rgba(47,224,127,0.08)] transition-all duration-300">
        {service.tag && (
          <span className="font-mono text-xs text-txt-dimmer mb-6 tracking-widest uppercase">
            {service.tag}
          </span>
        )}
        <h3 className="font-display font-700 text-2xl text-txt mb-4 leading-tight group-hover:text-green transition-colors">
          {service.title}
        </h3>
        <p className="font-body text-txt-dim text-sm leading-relaxed flex-1">
          {service.description}
        </p>
        <div className="mt-8 flex items-center gap-2 text-txt-dimmer group-hover:text-green transition-colors">
          <span className="font-body font-semibold text-sm">Learn more</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </div>
      </div>
    </RevealOnScroll>
  )
}

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-24" aria-labelledby="services-heading">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm text-green mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-2" />
            What I do
          </p>
          <h2
            id="services-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-txt mb-12 max-w-xl leading-tight"
          >
            How I can help you ship.
          </h2>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
