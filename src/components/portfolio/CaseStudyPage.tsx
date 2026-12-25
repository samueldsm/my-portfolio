import Link from 'next/link'

import { LanguageDocument } from './LanguageDocument'

type Locale = 'en' | 'es'

interface CaseStudyPageProps {
  locale: Locale
}

const linkedInUrl =
  'https://www.linkedin.com/in/samuel-david-santiesteban-macias/'

const copy = {
  es: {
    back: 'Volver al portafolio',
    language: 'EN',
    languageHref: '/en/case-studies/portfolio',
    eyebrow: 'Caso de estudio · Portafolio',
    title: 'Un portafolio que explica el trabajo antes de pedir una conversación.',
    intro:
      'Reorganicé mi portafolio para que alguien que llegue desde una candidatura pueda entender mi perfil, revisar un caso y encontrar cómo contactar.',
    sections: [
      ['El problema', 'La página anterior reunía experiencia y proyectos en una sola vista. No ofrecía un caso con URL propia ni una ruta clara desde un enlace compartido hasta el contacto.'],
      ['Mi contribución', 'Definí el alcance, reorganicé el contenido y construí la portada, el caso bilingüe y las rutas directas. También preparé los metadatos, el sitemap y el recorrido visible hacia LinkedIn.'],
      ['Alternativa y decisión', 'Una alternativa era guardar el idioma elegido en el navegador o inferirlo de sus preferencias. Eso no garantiza qué idioma verá alguien que abre el enlace desde otra sesión o dispositivo. Elegí rutas explícitas por idioma para que la URL indique qué versión se comparte.'],
      ['Cómo se construyó', 'La estructura usa rutas estáticas de Next.js y contenido en español e inglés. Cada versión entrega el idioma correcto en el HTML inicial y metadatos canónicos y alternos. La portada conecta el perfil con el caso y el contacto.'],
      ['Cómo se verifica', 'La validación cubrió lint, comprobación de tipos y compilación de producción. También revisó las rutas públicas directas, el cambio de idioma, el foco por teclado y el ancho de la página en móvil, tableta y escritorio.']
    ],
    evidence: 'Evidencia verificable',
    evidenceItems: [
      'yarn lint, yarn typecheck y yarn build finalizaron correctamente con Node.js 20.20.0, Yarn 1.22.22 y Next.js 16.5.1.',
      'Las cuatro rutas canónicas públicas respondieron con HTTP 200; / redirige a /es y una ruta de idioma no admitida responde 404.',
      'En el navegador no hubo desbordamiento horizontal a 360, 768 ni 1280 px; el foco de teclado fue visible y el selector abrió el caso en el idioma correspondiente.'
    ],
    evidenceLinks: [
      ['Portada en español', '/es'],
      ['Portada en inglés', '/en'],
      ['Caso en español', '/es/casos/portafolio'],
      ['Caso en inglés', '/en/case-studies/portfolio']
    ],
    nextTitle: 'Siguiente mejora',
    nextText: 'Un caso de una integración profesional se añadirá cuando exista autorización para publicar contexto, contribución y evidencia.',
    contact: 'Contactar por LinkedIn'
  },
  en: {
    back: 'Back to portfolio',
    language: 'ES',
    languageHref: '/es/casos/portafolio',
    eyebrow: 'Case study · Portfolio',
    title: 'A portfolio that explains the work before asking for a conversation.',
    intro:
      'I reorganized my portfolio so someone arriving from an application can understand my profile, inspect a case study, and find a contact path.',
    sections: [
      ['The problem', 'The previous page grouped experience and projects in one view. It did not provide a case study with its own URL or a clear path from a shared link to contact.'],
      ['My contribution', 'I defined the scope, reorganized the content, and built the homepage, bilingual case study, and direct routes. I also prepared the metadata, sitemap, and visible path to LinkedIn.'],
      ['Alternative and decision', 'One alternative was to store the selected language in the browser or infer it from browser preferences. That cannot guarantee what someone sees when opening a link in another session or device. I chose explicit language routes so the URL identifies the version being shared.'],
      ['How it was built', 'The structure uses static Next.js routes and English and Spanish content. Each version sends the correct language in the initial HTML, along with canonical and alternate metadata. The homepage connects the profile to the case study and contact.'],
      ['How it was verified', 'Validation covered lint, type checking, and a production build. It also checked the public direct routes, language switching, keyboard focus, and page width on mobile, tablet, and desktop.']
    ],
    evidence: 'Verifiable evidence',
    evidenceItems: [
      'yarn lint, yarn typecheck, and yarn build completed successfully with Node.js 20.20.0, Yarn 1.22.22, and Next.js 16.5.1.',
      'All four canonical public routes returned HTTP 200; / redirects to /es, and an unsupported locale route returns 404.',
      'Browser checks found no horizontal overflow at 360, 768, or 1280 px; keyboard focus was visible and the language selector opened the case in the selected language.'
    ],
    evidenceLinks: [
      ['Spanish homepage', '/es'],
      ['English homepage', '/en'],
      ['Spanish case study', '/es/casos/portafolio'],
      ['English case study', '/en/case-studies/portfolio']
    ],
    nextTitle: 'Next improvement',
    nextText: 'A professional integration case study will be added when there is approval to publish its context, contribution, and evidence.',
    contact: 'Contact on LinkedIn'
  }
} as const

export function CaseStudyPage({ locale }: CaseStudyPageProps) {
  const content = copy[locale]

  return (
    <>
      <LanguageDocument locale={locale} />
      <main className="min-h-screen">
        <article className="mx-auto max-w-3xl px-6 py-8 sm:px-10 sm:py-12">
          <header className="flex items-center justify-between">
            <Link href={`/${locale}`} className="text-sm font-semibold text-sky-300 transition hover:text-sky-200">← {content.back}</Link>
            <Link href={content.languageHref} lang={locale === 'es' ? 'en' : 'es'} className="rounded-full border border-slate-600 px-3 py-1.5 text-sm font-semibold text-slate-100 transition hover:border-sky-300">{content.language}</Link>
          </header>
          <section className="py-20">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">{content.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">{content.title}</h1>
            <p className="mt-8 text-xl leading-9 text-slate-300">{content.intro}</p>
          </section>
          <div className="space-y-12">
            {content.sections.map(([title, text]) => (
              <section key={title}>
                <h2 className="text-2xl font-semibold text-white">{title}</h2>
                <p className="mt-4 text-lg leading-8 text-slate-300">{text}</p>
              </section>
            ))}
            <section className="rounded-2xl border border-slate-700 bg-slate-900/65 p-7">
              <h2 className="text-2xl font-semibold text-white">{content.evidence}</h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                {content.evidenceItems.map(item => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-sky-300">•</span><span>{item}</span></li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {content.evidenceLinks.map(([label, href]) => (
                  <Link key={href} href={href} className="text-sky-300 underline underline-offset-4 transition hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300">
                    {label}
                  </Link>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white">{content.nextTitle}</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">{content.nextText}</p>
            </section>
          </div>
          <aside className="mt-16 rounded-2xl bg-sky-300 p-8 text-slate-950">
            <p className="text-xl font-semibold">{locale === 'es' ? '¿Quieres hablar sobre una aplicación o una integración?' : 'Want to discuss an application or integration?'}</p>
            <a href={linkedInUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800">{content.contact}</a>
          </aside>
        </article>
      </main>
    </>
  )
}
