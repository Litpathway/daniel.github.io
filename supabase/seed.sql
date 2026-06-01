-- ============================================================
-- Seed data — run after schema.sql
-- ============================================================

-- PROFILE
insert into profile (
  id, name, eyebrow, role_html, intro,
  about_eyebrow, about_title, about_p1, about_p2_title, about_p2,
  contact_line, email, cv_url,
  socials, cta_title, cta_body
) values (
  1,
  'Daniel Bolu',
  'Hello, I''m Daniel — based in Lagos',
  'Flutter Developer <span class="text-green">&amp;</span> <u>Founder</u>.',
  'I design and ship production mobile apps and SaaS products — and I run the company they belong to. Currently building Zerall, the operating system for the China–Nigeria trade corridor, with two products already live in a real freight business.',
  'About me',
  'A builder who ships, not just plans.',
  'I''m a Flutter and full-stack developer who learned to build by solving real problems inside a working logistics company. Every app I write has a user the next morning.',
  'What I''ve actually learned:',
  'How to ship offline-first apps that survive bad connectivity, design clean UI under real constraints, model data properly with Supabase/Postgres, and think about products as a founder — not just code tickets.',
  'daniel@zerall.co · @bolu_niel',
  'daniel@zerall.co',
  null,
  '[{"label":"GitHub","url":"https://github.com/bolu_niel"},{"label":"TikTok","url":"https://tiktok.com/@bolu_niel"},{"label":"Instagram","url":"https://instagram.com/bolu_niel"}]',
  'Let''s build something that ships.',
  'Whether it''s a mobile app, a SaaS product, or an end-to-end system — I''m interested in work that solves real problems. Let''s talk.'
) on conflict (id) do update set
  name = excluded.name,
  eyebrow = excluded.eyebrow,
  role_html = excluded.role_html,
  intro = excluded.intro,
  about_eyebrow = excluded.about_eyebrow,
  about_title = excluded.about_title,
  about_p1 = excluded.about_p1,
  about_p2_title = excluded.about_p2_title,
  about_p2 = excluded.about_p2,
  contact_line = excluded.contact_line,
  email = excluded.email,
  socials = excluded.socials,
  cta_title = excluded.cta_title,
  cta_body = excluded.cta_body;

-- STATS
truncate stats;
insert into stats (kind, position, value, caption) values
  ('badge',   0, '5+',  'Years building'),
  ('badge',   1, '2',   'Products live'),
  ('badge',   2, '10+', 'Apps shipped'),
  ('counter', 0, '2',   'Products in production'),
  ('counter', 1, '10+', 'Apps & tools shipped'),
  ('counter', 2, '4',   'Product modules architected'),
  ('counter', 3, '1',   'Company founded');

-- SERVICES
truncate services;
insert into services (position, tag, title, description, featured) values
  (0, 'Primary craft', 'Mobile App Development', 'End-to-end Flutter development: architecture, offline-first data sync, custom UI, and Play/App Store delivery. Built for real users in real conditions.', true),
  (1, 'Backend & data', 'Full-Stack & SaaS', 'Supabase Postgres schemas, RLS, Edge Functions, and Next.js frontends. I model the data correctly so the product can grow.', false),
  (2, 'Product thinking', 'Design & Strategy', 'Figma-to-Flutter UI systems, design tokens, and founder-level product thinking. I care about what ships, not just what looks good in a mock.', false);

-- SKILLS
truncate skills;
insert into skills (position, name, level, percent) values
  (0, 'Flutter & Dart',          'Expert',    95),
  (1, 'Supabase & Postgres',     'Advanced',  88),
  (2, 'Riverpod',                'Advanced',  86),
  (3, 'UI/UX & Design Systems',  'Advanced',  84),
  (4, 'Python (data pipelines)', 'Proficient',78),
  (5, 'Next.js & TypeScript',    'Proficient',72);

-- PROJECTS
truncate projects;
insert into projects (position, title, category, description, status, accent, stack, filters) values
  (0, 'Kova',            'Zerall · Mobile',   'Offline-first manifest processing → per-customer packing lists dispatched over WhatsApp via wa.me deep links. No backend, no SMS gateway.', '● LIVE',     'green', ARRAY['Flutter','url_launcher','offline-first'], ARRAY['product','mobile']),
  (1, 'Senda',           'Zerall · Mobile',   'CBM billing engine turning cubic-meter calcs and balances into sendable WhatsApp payment messages.',                                        '● LIVE',     'amber', ARRAY['Flutter','Dart','billing'],             ARRAY['product','mobile']),
  (2, 'Trace',           'Zerall · Mobile',   'White-label container tracking; importers register by phone number and track shipments under each forwarder''s brand.',                   '◐ IN DEV',   'teal',  ARRAY['Flutter','Supabase','white-label'],      ARRAY['product','mobile']),
  (3, 'Companies',       'Zerall · Platform', 'Supabase-backed tenancy & identity hub — the keystone that turns local tools into a multi-tenant SaaS.',                                  '◐ IN DEV',   'slate', ARRAY['Flutter Desktop','Supabase','OAuth'],    ARRAY['product']),
  (4, 'Warehouse POS',   'Savelanded · Tools','Fintech-styled POS for a real warehouse cashier desk; iterated until it matched how staff actually work.',                                 '● INTERNAL', 'green', ARRAY['Flutter','POS','UI'],                    ARRAY['tools']),
  (5, 'Message Triage',  'Personal · AI',     'AI triage app scoring priority and drafting replies across WhatsApp, Gmail and Instagram DMs.',                                            'PROTOTYPE',  'slate', ARRAY['Flutter','Claude API','AI'],             ARRAY['tools','mobile']),
  (6, 'Match Predictor', 'Data · Side project','Football outcome probability engine; Python/SQLite pipeline feeding a five-screen Flutter frontend.',                                     null,         'amber', ARRAY['Python','SQLite','Flutter'],             ARRAY['tools']),
  (7, 'ARC',             'SaaS · Social commerce','Social commerce platform for Nigerian creators; TikTok-style feed, ticket-based economy, creator-first identity.',                    null,         'teal',  ARRAY['Flutter','Supabase','social'],           ARRAY['product','mobile']),
  (8, 'iFitness Storefront','Client work · Web','Headless Shopify storefront; Next.js front end, Supabase data layer, Flutterwave payments. Delivered end to end.',                      null,         'rust',  ARRAY['Next.js','Supabase','Flutterwave'],       ARRAY['client']);

-- ADMIN — add yourself after creating your Supabase Auth account
-- insert into admins (email) values ('daniel@zerall.co');
