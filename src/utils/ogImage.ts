export const ogImageSize = { width: 1200, height: 630 }

const alt = {
  es: 'Samuel Santiesteban, Software Engineer, Fullstack & Frontend Specialist: aplicaciones web y comercio electrónico con React, Next.js y TypeScript',
  en: 'Samuel Santiesteban, Software Engineer, Fullstack & Frontend Specialist: web applications and e-commerce with React, Next.js, and TypeScript'
}

export function getOgImages(locale: 'es' | 'en') {
  return [{ url: `/og/${locale}`, ...ogImageSize, alt: alt[locale], type: 'image/png' }]
}
