import type { Profile, Stat, Service, Skill, Project } from './supabase/types'

export const SEED_PROFILE: Profile = {
  id: 1,
  name: 'Daniel Bolu',
  eyebrow: "Hello, I'm Daniel — based in Lagos",
  role_html: 'Flutter Developer <span class="text-green">&amp;</span> <u>Founder</u>.',
  intro:
    'I design and ship production mobile apps and SaaS products — and I run the company they belong to. Currently building Zerall, the operating system for the China–Nigeria trade corridor, with two products already live in a real freight business.',
  about_eyebrow: 'About me',
  about_title: 'A builder who ships, not just plans.',
  about_p1:
    "I'm a Flutter and full-stack developer who learned to build by solving real problems inside a working logistics company. Every app I write has a user the next morning.",
  about_p2_title: "What I've actually learned:",
  about_p2:
    'How to ship offline-first apps that survive bad connectivity, design clean UI under real constraints, model data properly with Supabase/Postgres, and think about products as a founder — not just code tickets.',
  contact_line: 'daniel@zerall.co · @bolu_niel',
  email: 'daniel@zerall.co',
  cv_url: null,
  hero_image: null,
  about_image: null,
  socials: [
    { label: 'GitHub', url: 'https://github.com/bolu_niel' },
    { label: 'TikTok', url: 'https://tiktok.com/@bolu_niel' },
    { label: 'Instagram', url: 'https://instagram.com/bolu_niel' },
  ],
  cta_title: "Let's build something that ships.",
  cta_body:
    "Whether it's a mobile app, a SaaS product, or an end-to-end system — I'm interested in work that solves real problems. Let's talk.",
}

export const SEED_STATS: Stat[] = [
  { id: 'b1', kind: 'badge', position: 0, value: '5+', caption: 'Years building' },
  { id: 'b2', kind: 'badge', position: 1, value: '2', caption: 'Products live' },
  { id: 'b3', kind: 'badge', position: 2, value: '10+', caption: 'Apps shipped' },
  { id: 'c1', kind: 'counter', position: 0, value: '2', caption: 'Products in production' },
  { id: 'c2', kind: 'counter', position: 1, value: '10+', caption: 'Apps & tools shipped' },
  { id: 'c3', kind: 'counter', position: 2, value: '4', caption: 'Product modules architected' },
  { id: 'c4', kind: 'counter', position: 3, value: '1', caption: 'Company founded' },
]

export const SEED_SERVICES: Service[] = [
  {
    id: 's1',
    position: 0,
    tag: 'Primary craft',
    title: 'Mobile App Development',
    description:
      'End-to-end Flutter development: architecture, offline-first data sync, custom UI, and Play/App Store delivery. Built for real users in real conditions.',
    featured: true,
  },
  {
    id: 's2',
    position: 1,
    tag: 'Backend & data',
    title: 'Full-Stack & SaaS',
    description:
      'Supabase Postgres schemas, RLS, Edge Functions, and Next.js frontends. I model the data correctly so the product can grow.',
    featured: false,
  },
  {
    id: 's3',
    position: 2,
    tag: 'Product thinking',
    title: 'Design & Strategy',
    description:
      'Figma-to-Flutter UI systems, design tokens, and founder-level product thinking. I care about what ships, not just what looks good in a mock.',
    featured: false,
  },
]

export const SEED_SKILLS: Skill[] = [
  { id: 'sk1', position: 0, name: 'Flutter & Dart', level: 'Expert', percent: 95 },
  { id: 'sk2', position: 1, name: 'Supabase & Postgres', level: 'Advanced', percent: 88 },
  { id: 'sk3', position: 2, name: 'Riverpod', level: 'Advanced', percent: 86 },
  { id: 'sk4', position: 3, name: 'UI/UX & Design Systems', level: 'Advanced', percent: 84 },
  { id: 'sk5', position: 4, name: 'Python (data pipelines)', level: 'Proficient', percent: 78 },
  { id: 'sk6', position: 5, name: 'Next.js & TypeScript', level: 'Proficient', percent: 72 },
]

export const SEED_PROJECTS: Project[] = [
  {
    id: 'p1',
    position: 0,
    title: 'Kova',
    category: 'Zerall · Mobile',
    description:
      'Offline-first manifest processing → per-customer packing lists dispatched over WhatsApp via wa.me deep links. No backend, no SMS gateway.',
    status: '● LIVE',
    accent: 'green',
    stack: ['Flutter', 'url_launcher', 'offline-first'],
    filters: ['product', 'mobile'],
    image: null,
  },
  {
    id: 'p2',
    position: 1,
    title: 'Senda',
    category: 'Zerall · Mobile',
    description:
      'CBM billing engine turning cubic-meter calcs and balances into sendable WhatsApp payment messages.',
    status: '● LIVE',
    accent: 'amber',
    stack: ['Flutter', 'Dart', 'billing'],
    filters: ['product', 'mobile'],
    image: null,
  },
  {
    id: 'p3',
    position: 2,
    title: 'Trace',
    category: 'Zerall · Mobile',
    description:
      'White-label container tracking; importers register by phone number and track shipments under each forwarder\'s brand.',
    status: '◐ IN DEV',
    accent: 'teal',
    stack: ['Flutter', 'Supabase', 'white-label'],
    filters: ['product', 'mobile'],
    image: null,
  },
  {
    id: 'p4',
    position: 3,
    title: 'Companies',
    category: 'Zerall · Platform',
    description:
      'Supabase-backed tenancy & identity hub — the keystone that turns local tools into a multi-tenant SaaS.',
    status: '◐ IN DEV',
    accent: 'slate',
    stack: ['Flutter Desktop', 'Supabase', 'OAuth'],
    filters: ['product'],
    image: null,
  },
  {
    id: 'p5',
    position: 4,
    title: 'Warehouse POS',
    category: 'Savelanded · Tools',
    description:
      'Fintech-styled POS for a real warehouse cashier desk; iterated until it matched how staff actually work.',
    status: '● INTERNAL',
    accent: 'green',
    stack: ['Flutter', 'POS', 'UI'],
    filters: ['tools'],
    image: null,
  },
  {
    id: 'p6',
    position: 5,
    title: 'Message Triage',
    category: 'Personal · AI',
    description:
      'AI triage app scoring priority and drafting replies across WhatsApp, Gmail and Instagram DMs.',
    status: 'PROTOTYPE',
    accent: 'slate',
    stack: ['Flutter', 'Claude API', 'AI'],
    filters: ['tools', 'mobile'],
    image: null,
  },
  {
    id: 'p7',
    position: 6,
    title: 'Match Predictor',
    category: 'Data · Side project',
    description:
      'Football outcome probability engine; Python/SQLite pipeline feeding a five-screen Flutter frontend.',
    status: null,
    accent: 'amber',
    stack: ['Python', 'SQLite', 'Flutter'],
    filters: ['tools'],
    image: null,
  },
  {
    id: 'p8',
    position: 7,
    title: 'ARC',
    category: 'SaaS · Social commerce',
    description:
      'Social commerce platform for Nigerian creators; TikTok-style feed, ticket-based economy, creator-first identity.',
    status: null,
    accent: 'teal',
    stack: ['Flutter', 'Supabase', 'social'],
    filters: ['product', 'mobile'],
    image: null,
  },
  {
    id: 'p9',
    position: 8,
    title: 'iFitness Storefront',
    category: 'Client work · Web',
    description:
      'Headless Shopify storefront; Next.js front end, Supabase data layer, Flutterwave payments. Delivered end to end.',
    status: null,
    accent: 'rust',
    stack: ['Next.js', 'Supabase', 'Flutterwave'],
    filters: ['client'],
    image: null,
  },
]
