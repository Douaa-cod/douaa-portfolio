// Structural data (company, tags, links, projects) — display text lives in translations.js
export const experiences = [
  {
    id: 'freelance',
    company: 'Freelance',
    isCurrent: true,
    employmentType: 'freelance',
    tags: ['WordPress', 'PHP', 'React.js', 'Node.js', 'PrestaShop'],
    projects: [
      { label: 'Tumour.me', url: 'https://www.tumour.me/' },
      { label: 'Mission Tech', url: 'https://missiontech.ca/' },
      { label: 'Image de Soie', url: 'https://imagedesoie.com/' },
      { label: 'Massage Boutik', url: 'https://massageboutik.com/' },
    ],
  },
  {
    id: 'cosa',
    company: 'Cosa',
    isCurrent: false,
    employmentType: 'fullTime',
    tags: ['WordPress', 'Sage', 'Blade', 'Tailwind', 'GitLab'],
    projects: [
      { label: 'Cosa Website', url: 'https://www.justcosa.com/' },
      { label: 'Oaking', url: null },
    ],
  },
  {
    id: 'balestratv',
    company: 'BalestraTV',
    isCurrent: false,
    employmentType: 'freelance',
    tags: ['WordPress', 'Custom Theme', 'Responsive'],
    projects: [{ label: 'InspireFSL', url: null, confidential: true }],
  },
  {
    id: 'oncode',
    company: 'OnCode',
    isCurrent: false,
    employmentType: 'fullTime',
    tags: ['WordPress', 'WooCommerce', 'PHP'],
    projects: [
      { label: "Ouest de l'Île", url: 'https://ouestdelile.ca/' },
      { label: 'Foyer du Monde', url: 'http://foyerdumonde.ca/' },
      { label: 'Tonic Performance', url: 'https://tonicperformance.com/' },
      { label: 'Aliments Amga', url: 'https://alimentsamga.com/' },
      { label: 'Réseau Ma Clinique', url: null },
    ],
  },
  {
    id: 'plateformance',
    company: 'Plateformance SARL',
    isCurrent: false,
    employmentType: 'fullTime',
    tags: ['Web', 'PHP'],
  },
  {
    id: 'devfutur',
    company: 'DEV-FUTUR',
    isCurrent: false,
    employmentType: 'fullTime',
    tags: ['Web', 'PHP', 'JavaScript'],
  },
]
