/**
 * Portfolio projects, shown in this order.
 *
 * `isConcept: false` — real work listed on Atika's LinkedIn. Add only facts and
 * figures the client has approved.
 * `isConcept: true`  — invented brands that demonstrate approach. Their `goals`
 * are targets, not achieved results.
 *
 * `challenge`, `pillars`, `goals` and `note` are optional. `posts` needs at
 * least two entries because the artwork uses them.
 * `theme` colours drive the generated artwork, so no image files are needed.
 */
export const projects = [
  {
    slug: 'summer-internship-campaign',
    isConcept: false,
    brand: 'Preesoft',
    title: 'A summer internship campaign that travelled organically',
    category: 'Campaign',
    industry: 'Software & careers',
    platforms: ['Instagram'],
    timeline: '2026',
    theme: { bg: '#6d4bd8', fg: '#f7f3ff', accent: '#f3c6f1' },
    headline: '211K+ views, zero bought followers',
    challenge:
      'Growing the Instagram community was a real challenge and the numbers were not moving as expected. Buying followers was suggested as a shortcut.',
    strategy: [
      'Reject shortcuts and commit to authentic content and a genuine audience.',
      'Keep publishing valuable content while learning what the audience responds to.',
      'Improve the strategy continuously, then launch the internship campaign with a dedicated video.',
    ],
    posts: [
      { format: 'Campaign', hook: 'Summer internship' },
      { format: 'Growth', hook: '700+ followers in 24h' },
    ],
    goals: [
      { label: 'Video views', target: '211K+' },
      { label: 'Accounts reached', target: '115K+' },
      { label: 'Saves', target: '1,425' },
      { label: 'Shares', target: '1,631' },
      { label: 'Comments', target: '559' },
      { label: 'Likes', target: '793+' },
    ],
    note: 'Figures as published on LinkedIn. The campaign was a team effort at Preesoft. A personal goal of 800 new followers by the end of the week was also reached.',
  },
  {
    slug: 'preesoft-ascend-2026',
    isConcept: false,
    brand: 'Preesoft',
    title: 'Leading Preesoft Ascend 2026, the 9th anniversary event',
    category: 'Events',
    industry: 'Employer brand',
    platforms: ['LinkedIn'],
    timeline: '2026',
    theme: { bg: '#231942', fg: '#f9f7ff', accent: '#a78bfa' },
    headline: 'Nine years, one team',
    challenge:
      'Mark nine years of Preesoft with a company event that came together the way the team imagined it, through late changes and tight coordination.',
    strategy: [
      'Manage and coordinate the event as Team Lead, from planning to execution.',
      'Keep discussions, follow-ups and last-minute changes moving behind the scenes.',
      'Share the story afterwards and credit the whole team.',
    ],
    posts: [
      { format: 'Event', hook: 'Ascend 2026' },
      { format: 'Role', hook: 'Team Lead' },
    ],
  },
  {
    slug: 'hamza-sports',
    isConcept: false,
    brand: 'Hamza Sports',
    title: 'A website and social presence for a sports brand',
    category: 'Web & Social',
    industry: 'Sports',
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    timeline: 'November 2023',
    theme: { bg: '#d9ccff', fg: '#20114a', accent: '#6d3fd1' },
    headline: 'Site and social, in step',
    strategy: [
      'Design and develop the Hamzasports.com website.',
      'Handle the brand’s Instagram, Facebook and LinkedIn pages.',
    ],
    posts: [
      { format: 'Website', hook: 'Hamzasports.com' },
      { format: 'Social', hook: '3 platforms' },
    ],
  },
  {
    slug: 'cfe-solutions',
    isConcept: false,
    brand: 'CFE Solutions',
    title: 'Website design and development for CFE Solutions',
    category: 'Web & Social',
    industry: 'Business services',
    platforms: ['Web'],
    timeline: 'May — August 2023',
    theme: { bg: '#cfd6ff', fg: '#161c50', accent: '#a78bfa' },
    headline: 'Built for the web',
    strategy: ['Design and develop the cfe-solutions.co.uk website.'],
    posts: [
      { format: 'Website', hook: 'cfe-solutions.co.uk' },
      { format: 'Scope', hook: 'Design + build' },
    ],
  },
  {
    slug: 'carewell-clinic',
    isConcept: true,
    brand: 'CareWell Clinic',
    title: 'Earning patient trust for a family clinic',
    category: 'Healthcare',
    industry: 'Medical & wellness',
    platforms: ['Instagram', 'Facebook', 'YouTube Shorts'],
    timeline: '90-day trust plan',
    theme: { bg: '#ece4ff', fg: '#2a1a55', accent: '#ff7aa8' },
    headline: 'Care you can follow',
    challenge:
      'Patients search online before booking, but the clinic pages only share opening hours and holiday greetings.',
    strategy: [
      'Let doctors answer common questions in short, plain-language videos reviewed before publishing.',
      'Build a weekly health-awareness series around seasonal concerns.',
      'Share patient stories only with written consent, and never promise outcomes.',
    ],
    pillars: [
      { name: 'Health education', share: 45 },
      { name: 'Meet the doctors', share: 25 },
      { name: 'Clinic services', share: 20 },
      { name: 'Community care', share: 10 },
    ],
    posts: [
      { format: 'Reel', hook: 'Ask the doctor' },
      { format: 'Carousel', hook: 'When to book a check-up' },
      { format: 'Story', hook: 'Health myth or fact?' },
    ],
    goals: [
      { label: 'Appointment enquiries', target: '+30%' },
      { label: 'Educational post saves', target: '2×' },
      { label: 'Doctor-led videos', target: '24' },
    ],
  },
  {
    slug: 'saffron-table',
    isConcept: true,
    brand: 'Saffron Table',
    title: 'Filling weekday tables for a neighbourhood restaurant',
    category: 'Content',
    industry: 'Food & dining',
    platforms: ['Instagram', 'TikTok', 'Facebook'],
    timeline: '8-week launch plan',
    theme: { bg: '#ffd9a8', fg: '#3a2104', accent: '#8b5cf6' },
    headline: 'Tonight tastes better',
    challenge:
      'Weekends are busy, but Monday to Thursday is quiet. The feed shows plated dishes with no people, story or reason to visit this week.',
    strategy: [
      'Put the kitchen on camera: the chef, the sizzle, the first bite.',
      'Create a weekly ritual, "Tandoor Tuesday", that gives followers a date to plan around.',
      'Invite local food creators to tasting nights and repost guest content.',
    ],
    pillars: [
      { name: 'Behind the pass', share: 40 },
      { name: 'Guest moments', share: 30 },
      { name: 'Weekly offers', share: 20 },
      { name: 'Our story', share: 10 },
    ],
    posts: [
      { format: 'Reel', hook: 'Wait for the sizzle…' },
      { format: 'Carousel', hook: '5 dishes regulars never skip' },
      { format: 'Story', hook: 'Vote: next week’s special' },
    ],
    goals: [
      { label: 'Weekday reservations', target: '+25%' },
      { label: 'Reel saves & shares', target: '2×' },
      { label: 'Creator collaborations', target: '6' },
    ],
  },
  {
    slug: 'bloom-and-bare',
    isConcept: true,
    brand: 'Bloom & Bare',
    title: 'Launching a gentle skincare line with trust first',
    category: 'Launch',
    industry: 'Beauty',
    platforms: ['Instagram', 'TikTok', 'Pinterest'],
    timeline: '6-week product launch',
    theme: { bg: '#f8d3ee', fg: '#3f1238', accent: '#b0489b' },
    headline: 'Skin, minus the noise',
    challenge:
      'A new brand in a crowded category needs credibility before it asks anyone to buy.',
    strategy: [
      'Tease ingredients and the founder’s reasons before revealing the products.',
      'Seed samples with micro-creators and ask for honest first impressions.',
      'Answer real skin questions in short, calm explainer videos.',
    ],
    pillars: [
      { name: 'Ingredient education', share: 35 },
      { name: 'Creator reviews', share: 30 },
      { name: 'Founder story', share: 20 },
      { name: 'Product drops', share: 15 },
    ],
    posts: [
      { format: 'Reel', hook: 'Read the label with me' },
      { format: 'Carousel', hook: 'Your 3-step morning' },
      { format: 'Pin', hook: 'Barrier-care cheat sheet' },
    ],
    goals: [
      { label: 'Launch waitlist', target: '1,000' },
      { label: 'Seeded creators', target: '20' },
      { label: 'Engagement rate', target: '5%' },
    ],
  },
  {
    slug: 'nook-and-grain',
    isConcept: true,
    brand: 'Nook & Grain',
    title: 'Turning home-decor inspiration into store visits',
    category: 'Paid Ads',
    industry: 'Home & lifestyle',
    platforms: ['Instagram', 'Facebook', 'Pinterest'],
    timeline: '12-week funnel',
    theme: { bg: '#4a3478', fg: '#f4edff', accent: '#ffd9a8' },
    headline: 'Small corner, big calm',
    challenge:
      'Beautiful product photos earn likes, but the path from admiring to buying is unclear.',
    strategy: [
      'Show products in real, small rooms with before-and-after transformations.',
      'Retarget video viewers with a styled collection and clear price.',
      'Test three creative angles each fortnight and keep the best performer.',
    ],
    pillars: [
      { name: 'Room makeovers', share: 40 },
      { name: 'Styling tips', share: 25 },
      { name: 'Shoppable sets', share: 25 },
      { name: 'Maker stories', share: 10 },
    ],
    posts: [
      { format: 'Reel', hook: 'One shelf, three moods' },
      { format: 'Ad', hook: 'The reading-nook set' },
      { format: 'Pin', hook: 'Rental-friendly ideas' },
    ],
    goals: [
      { label: 'Return on ad spend', target: '3×' },
      { label: 'Cost per click', target: '−20%' },
      { label: 'Catalogue visits', target: '+40%' },
    ],
  },
  {
    slug: 'orbit-academy',
    isConcept: true,
    brand: 'Orbit Academy',
    title: 'Positioning an online academy as a career partner',
    category: 'Strategy',
    industry: 'Education',
    platforms: ['LinkedIn', 'Instagram', 'YouTube Shorts'],
    timeline: '90-day roadmap',
    theme: { bg: '#4b3fb5', fg: '#f3f1ff', accent: '#e4b5ff' },
    headline: 'Learn it. Show it.',
    challenge:
      'Course ads blend together. Prospective students want proof that the skills lead somewhere.',
    strategy: [
      'Publish free mini-lessons that deliver value before any pitch.',
      'Give instructors a LinkedIn voice with a simple weekly writing system.',
      'Showcase student projects as the core evidence.',
    ],
    pillars: [
      { name: 'Mini-lessons', share: 40 },
      { name: 'Student projects', share: 30 },
      { name: 'Instructor insight', share: 20 },
      { name: 'Enrolment', share: 10 },
    ],
    posts: [
      { format: 'Document', hook: 'Portfolio checklist' },
      { format: 'Short', hook: 'One skill in 60 seconds' },
      { format: 'Post', hook: 'What hiring teams notice' },
    ],
    goals: [
      { label: 'Qualified leads', target: '200' },
      { label: 'Page followers', target: '+30%' },
      { label: 'Webinar sign-ups', target: '150' },
    ],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
