import { fetchProfile, fetchStats, fetchServices, fetchSkills, fetchProjects } from '@/lib/queries'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Toolkit from '@/components/sections/Toolkit'
import Work from '@/components/sections/Work'
import Cta from '@/components/sections/Cta'
import Footer from '@/components/sections/Footer'

// ISR: revalidate every 60 seconds; admin saves trigger on-demand revalidation
export const revalidate = 60

export default async function Home() {
  const [profile, stats, services, skills, projects] = await Promise.all([
    fetchProfile(),
    fetchStats(),
    fetchServices(),
    fetchSkills(),
    fetchProjects(),
  ])

  const badges = stats
    .filter((s) => s.kind === 'badge')
    .sort((a, b) => a.position - b.position)
  const counters = stats
    .filter((s) => s.kind === 'counter')
    .sort((a, b) => a.position - b.position)

  return (
    <>
      <Nav name={profile.name} />
      <main>
        <Hero profile={profile} badges={badges} />
        <About profile={profile} counters={counters} />
        <Services services={services} />
        <Work projects={projects} />
        <Toolkit skills={skills} />
        <Cta profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  )
}
