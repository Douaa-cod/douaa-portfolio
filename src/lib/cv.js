// CV files are detected at build time: the download button only renders when the PDF exists.
const cvFiles = import.meta.glob('../assets/cv/*.pdf', { eager: true, query: '?url', import: 'default' })

export const cvFileNames = {
  en: 'Douaa-Yazidi-CV-EN.pdf',
  fr: 'Douaa-Yazidi-CV-FR.pdf',
}

export function getCvUrl(lang) {
  return cvFiles[`../assets/cv/${cvFileNames[lang]}`] ?? null
}
