/** Language-independent site data; texts per language live in src/i18n/ui.ts. */
export const site = {
  name: 'Antonio Lara Gutiérrez',
  firstName: 'Antonio',
  lastName: 'Lara Gutiérrez',
  email: 'alara@uma.es',
};

export interface Social {
  name: string;
  icon:
    | 'mail'
    | 'github'
    | 'linkedin'
    | 'orcid'
    | 'scholar'
    | 'researchgate'
    | 'scopus'
    | 'clarivate'
    | 'lab';
  href: string;
  label: string;
  /** Translated label (src/i18n/ui.ts → social) instead of `label`. */
  i18n?: 'email' | 'nics';
}

export const socials: Social[] = [
  { name: 'email', icon: 'mail', href: `mailto:${site.email}`, label: 'Email', i18n: 'email' },
  {
    name: 'orcid',
    icon: 'orcid',
    href: 'https://orcid.org/0009-0009-0796-4631',
    label: 'ORCID',
  },
  {
    name: 'scholar',
    icon: 'scholar',
    href: 'https://scholar.google.com/citations?user=5quPVUQAAAAJ&hl=en',
    label: 'Google Scholar',
  },
  {
    name: 'researchgate',
    icon: 'researchgate',
    href: 'https://www.researchgate.net/profile/Antonio-Lara-Gutierrez',
    label: 'ResearchGate',
  },
  {
    name: 'scopus',
    icon: 'scopus',
    href: 'https://www.scopus.com/authid/detail.uri?authorId=60084420300',
    label: 'Scopus',
  },
  {
    name: 'wos',
    icon: 'clarivate',
    href: 'https://www.webofscience.com/wos/author/record/RJB-2855-2026',
    label: 'Web of Science',
  },
  {
    name: 'nics',
    icon: 'lab',
    href: 'https://www.nics.uma.es/antonio-lara/',
    label: 'NICS Lab profile',
    i18n: 'nics',
  },
  { name: 'github', icon: 'github', href: 'https://github.com/antoniol00', label: 'GitHub' },
  {
    name: 'linkedin',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/antonio-lara-gutierrez',
    label: 'LinkedIn',
  },
];

/** Main navigation; labels come from src/i18n/ui.ts → nav. */
export const nav = [
  { key: 'about', href: '/' },
  { key: 'activities', href: '/activities' },
  { key: 'publications', href: '/publications' },
  { key: 'projects', href: '/projects' },
  { key: 'cv', href: '/cv' },
  { key: 'gallery', href: '/gallery' },
] as const;

/** A social link's label in the given language. */
export const socialLabel = (s: Social, t: { social: Record<'email' | 'nics', string> }) =>
  s.i18n ? t.social[s.i18n] : s.label;
