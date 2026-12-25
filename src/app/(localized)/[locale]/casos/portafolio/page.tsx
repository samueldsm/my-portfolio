import { CaseStudyPage } from '@/components/portfolio/CaseStudyPage'
import { getOgImages } from '@/utils/ogImage'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const title = 'Caso de estudio: renovación del portafolio'
const description = 'Cómo Samuel Santiesteban renovó su portafolio para explicar su trabajo y facilitar el contacto.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/es/casos/portafolio',
    languages: {
      es: '/es/casos/portafolio',
      en: '/en/case-studies/portfolio',
      'x-default': '/es/casos/portafolio'
    }
  },
  openGraph: {
    title,
    description,
    url: '/es/casos/portafolio',
    siteName: 'Samuel Santiesteban',
    locale: 'es_ES',
    type: 'article',
    alternateLocale: ['en_US'],
    images: getOgImages('es')
  },
  twitter: { card: 'summary_large_image', title, description }
}

export default async function SpanishPortfolioCaseStudyPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale !== 'es') notFound()
  return <CaseStudyPage locale="es" />
}
