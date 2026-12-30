/**
 * The chat assistant's brain: it matches a question to a topic and answers from
 * the files in `src/data`, so it never says anything the site does not.
 * No network requests and no AI model.
 */
import { clients } from '@/data/clients';
import { processSteps } from '@/data/process';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { campaignStats } from '@/data/stats';
import { strengths } from '@/data/strengths';

const list = (items) => items.map((item) => `• ${item}`).join('\n');
const number = (value) => value.toLocaleString('en-US');

const contactLinks = [
  profile.email && { label: 'Email', href: `mailto:${profile.email}` },
  profile.phone && { label: 'Call', href: `tel:${profile.phoneLink}` },
  profile.linkedin && { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Enquiry form', to: '/#contact' },
].filter(Boolean);

const projectLink = (slug, label = 'View case study') => ({ label, to: `/work/${slug}` });

const job = profile.journey.find((item) => item.org === profile.company);
const education = profile.journey.filter((item) => item !== job);

export const greeting = {
  text: `Buzz buzz! I’m ${profile.firstName}’s assistant bee. Ask me about services, projects, experience or how to get in touch.`,
};

export const suggestions = ['Services', 'Projects', 'Experience', 'Results', 'Contact'];

// Checked before the general topics, so “tell me about Ezelogs” finds Ezelogs.
const projectTopics = [
  [/\bintern(ship)?\b|\bsummer\b/, 'summer-internship-campaign'],
  [/\bascend\b|\banniversary\b/, 'preesoft-ascend-2026'],
  [/\bnr\b|\bortho/, 'nr-orthopedic'],
  [/\bhope\b|\bheal\b|\brehab/, 'hope-and-heal'],
  [/\bezelogs?\b|\bconstruction\b/, 'ezelogs'],
  [/\bpree ?de?cor\b|\bdecor/, 'preedecor'],
  [/\bhamza\b|\bcricket\b|\bfootball\b/, 'hamza-sports'],
  [/\bcfe\b/, 'cfe-solutions'],
  [/\bpreesoft\b/, 'preesoft-brand'],
];

const serviceTopics = [
  ['ads', /\bads?\b|\bmeta\b|\bpaid\b|\badvertis|\bppc\b|\bbudget/],
  ['social', /\bsocial media\b|\binstagram\b|\bfacebook\b|\btik ?tok\b|\byou ?tube\b/],
  ['content', /\bcontent\b|\bcopy ?writ|\bcaption/],
  ['personal-branding', /\bceo\b|\bpersonal brand|\bleadership brand/],
  ['brand', /\bbranding\b|\bbrand (strategy|identity)\b/],
  ['healthcare', /\bhealth ?care\b|\bclinic|\bdoctor|\bmedical|\bhospital|\bpatient/],
  ['events', /\bevents?\b|\bpr\b|\bpartnership/],
  ['analytics', /\banalytics?\b|\breport|\bkpi/],
  ['strategy', /\bstrategy\b|\bplanning\b|\bresearch\b/],
];

const topics = [
  {
    test: /\bcontact\b|\bemail\b|\bphone\b|\bnumber\b|\bcall\b|\breach\b|\bwhats ?app\b|\bmessage\b|\bhire\b|\bwork (with|together)\b|\bget in touch\b|\bbook\b/,
    reply: () => ({
      text: `You can reach ${profile.firstName} here:\n${list([profile.email, profile.phone, profile.location].filter(Boolean))}`,
      links: contactLinks,
    }),
  },
  {
    test: /\bprice|\bpricing\b|\bcost|\bcharge|\brates?\b|\bfees?\b|\bquote\b|\bpackage|how much/,
    reply: () => ({
      text: `Rates aren’t listed because they depend on your goals and channels. Send ${profile.firstName} a short brief and ask for a quote.`,
      links: contactLinks,
    }),
  },
  {
    test: /\bresults?\b|\bviews?\b|\bfollowers?\b|\breach(ed)?\b|\bnumbers\b|\bachieve|\bsuccess/,
    reply: () => ({
      text: `From one organic campaign video:\n${list(campaignStats.items.map((s) => `${number(s.value)}${s.suffix} ${s.label.toLowerCase()}`))}`,
      links: [projectLink(campaignStats.slug, 'Read the story')],
    }),
  },
  {
    test: /\bservices?\b|\boffer|\bhelp\b|what (can|do) (you|she|atika) do/,
    reply: () => ({
      text: `${profile.firstName} offers:\n${list(services.map((s) => s.title))}\nAsk about any one for details.`,
      links: [{ label: 'See services', to: '/#services' }],
    }),
  },
  {
    test: /\bprojects?\b|\bportfolio\b|\bwork\b|\bcase stud/,
    reply: () => ({
      text: `Recent work:\n${list(projects.map((p) => p.brand).filter((b, i, all) => all.indexOf(b) === i))}\nName one to hear about it.`,
      links: [{ label: 'See all work', to: '/#work' }],
    }),
  },
  {
    test: /\bclients?\b|\bbrands?\b|\bcompanies\b/,
    reply: () => ({
      text: `Brands ${profile.firstName} works with:\n${list(clients.map((c) => `${c.name} (${c.sector})`))}`,
      links: [{ label: 'See clients', to: '/#clients' }],
    }),
  },
  {
    test: /\beducation\b|\bstud(y|ied)\b|\bdegree\b|\bqualif|\bcertif|\buniversity\b|\blums\b/,
    reply: () => ({
      text: list(education.map((item) => `${item.title}, ${item.org}`)),
    }),
  },
  {
    test: /\bexperience\b|\bjob\b|\brole\b|\bcareer\b|\bresume\b|\bcv\b|\byears\b|\bcurrent/,
    reply: () => ({
      text: `${job.title} at ${job.org}, ${job.period}. ${job.summary}`,
      links: [{ label: 'About', to: '/#about' }],
    }),
  },
  {
    test: /\bskills?\b|\bstrengths?\b|\bspeciali|\bexpert|good at/,
    reply: () => ({ text: `Core strengths:\n${list(strengths)}` }),
  },
  {
    test: /\bprocess\b|how (do|does) (you|she|it|atika) work|\bsteps?\b|\bstart(ed)?\b/,
    reply: () => ({
      text: `A project runs in ${processSteps.length} steps:\n${list(processSteps.map((s) => s.title))}`,
      links: [{ label: 'See the process', to: '/#process' }],
    }),
  },
  {
    test: /\bwhere\b|\blocation\b|\bbased\b|\bcity\b|\blahore\b|\bremote/,
    reply: () => ({ text: `${profile.firstName} is based in ${profile.location}.`, links: contactLinks }),
  },
  {
    test: /\bwho\b|\babout\b|\batika\b|\byourself\b/,
    reply: () => ({
      text: `${profile.name}: ${profile.headline}, based in ${profile.location}. ${profile.intro.replace(/^I turn/, `${profile.firstName} turns`)}`,
      links: [{ label: 'About', to: '/#about' }],
    }),
  },
  { test: /\bthanks?\b|\bthank you\b|\bshukria\b/, reply: () => ({ text: 'You’re welcome! Anything else?' }) },
  { test: /\b(hi|hello|hey|salam|assalam)\b/, reply: () => greeting },
];

export function answer(question) {
  const q = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const slug = projectTopics.find(([test]) => test.test(q))?.[1];
  const project = projects.find((item) => item.slug === slug);
  if (project) {
    return {
      text: `${project.brand}: ${project.summary}\nRole: ${project.role}.`,
      links: [projectLink(project.slug)],
    };
  }

  // Contact and price questions win over a service they happen to mention.
  const [contact, price] = topics;
  const urgent = [price, contact].find((topic) => topic.test.test(q));
  if (urgent) return urgent.reply();

  const id = serviceTopics.find(([, test]) => test.test(q))?.[0];
  const service = services.find((item) => item.id === id);
  if (service) {
    return {
      text: `${service.title}: ${service.summary}\n${list(service.deliverables)}`,
      links: [{ label: 'Ask about this', to: '/#contact' }],
    };
  }

  const topic = topics.find((item) => item.test.test(q));
  if (topic) return topic.reply();

  return {
    text: `I don’t have an answer for that. I can tell you about services, projects and experience, or you can ask ${profile.firstName} directly.`,
    links: contactLinks,
  };
}
