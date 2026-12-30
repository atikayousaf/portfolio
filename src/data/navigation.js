import { testimonials } from './testimonials';

/** `id` must match the section's DOM id on the home page. */
export const navLinks = [
  { id: 'clients', label: 'Clients' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'about', label: 'About' },
].filter((link) => link.id !== 'testimonials' || testimonials.length > 0);

export const platforms = [
  'Instagram',
  'TikTok',
  'LinkedIn',
  'Facebook',
  'YouTube',
  'Meta Ads',
];
