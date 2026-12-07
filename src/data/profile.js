// Single source of truth for personal contact details — localized labels live in translations.js
export const profile = {
  email: 'yazididouaa@gmail.com',
  phoneDisplay: '+33 7 82 49 27 68',
  phoneHref: 'tel:+33782492768',
  linkedinUrl: 'https://www.linkedin.com/in/douaa-yazidi-a84862150/',
  linkedinHandle: 'douaa-yazidi',
  portfolioUrl: 'https://www.douaayazidi.com/',
  careerStart: new Date(2017, 11, 1),
}

export function getYearsOfExperience(now = new Date()) {
  const { careerStart } = profile
  const months =
    (now.getFullYear() - careerStart.getFullYear()) * 12 + (now.getMonth() - careerStart.getMonth())
  return Math.floor(months / 12)
}

export const withYears = (text) => text.replace('{years}', getYearsOfExperience())
