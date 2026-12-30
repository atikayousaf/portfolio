/**
 * Client brands, shown in this order. Collected in November 2026 from each
 * client's public Instagram profile, plus the website or directory noted below.
 * Confirm the wording and permission to feature each client before launch.
 * `location` and `website` are optional. An empty list hides the section.
 */
export const clients = [
  {
    // Sources: Instagram bio and preesoft.com
    id: 'preesoft',
    name: 'Preesoft Pvt Ltd',
    monogram: 'PS',
    sector: 'Software & AI',
    summary: 'Software engineering company building SaaS, AI and cloud solutions for startups and enterprises.',
    services: ['Custom software', 'AI & machine learning', 'Cloud & DevOps'],
    location: 'Johar Town, Lahore',
    instagram: 'https://www.instagram.com/pree_soft/',
    website: 'https://preesoft.com/',
  },
  {
    // Sources: Instagram bio and nrorthomed.pk
    id: 'nr-orthomed',
    name: 'NR Medical & Orthopedic Center',
    monogram: 'NR',
    sector: 'Healthcare',
    isMedical: true,
    summary:
      'A consultant-led clinic for bone, joint, spine and internal medicine care, sharing doctor-led health education.',
    services: ['Orthopaedics', 'Joint replacement', 'Internal medicine'],
    location: '',
    instagram: 'https://www.instagram.com/nrorthopaedicsmedicalcenter/',
    website: 'https://nrorthomed.pk/',
  },
  {
    // Source: Instagram bio
    id: 'preedecor',
    name: 'Preedecor',
    monogram: 'PD',
    sector: 'Events & decor',
    summary: 'Event specialists for birthdays, weddings and corporate occasions, with catering and food.',
    services: ['Weddings', 'Birthdays', 'Corporate events'],
    location: 'Johar Town, Lahore',
    instagram: 'https://www.instagram.com/preedecor/',
    website: 'https://preedecor.com/',
  },
  {
    // Sources: Instagram profile and Marham directory listing (area)
    id: 'hope-and-heal',
    name: 'Hope & Heal Rehabilitation',
    monogram: 'HH',
    sector: 'Mental health',
    isMedical: true,
    summary: 'A rehabilitation centre dedicated to addiction and psychiatric treatment for patients.',
    services: ['Addiction treatment', 'Psychiatric care', 'Rehabilitation'],
    location: 'Johar Town, Lahore',
    instagram: 'https://www.instagram.com/hopehealrehabilitationcenter/',
    website: '',
  },
];
