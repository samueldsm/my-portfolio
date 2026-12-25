import { CaseStudyPage } from '@/components/portfolio/CaseStudyPage'
import { getOgImages } from '@/utils/ogImage'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const title = 'Case study: portfolio renewal'
const description = 'How Samuel Santiesteban renewed his portfolio to explain his work and make contact easier.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/en/case-studies/portfolio',
    languages: {
      es: '/es/casos/portafolio',
      en: '/en/case-studies/portfolio',
      'x-default': '/es/casos/portafolio'
    }
  },
  openGraph: {
    title,
    description,
    url: '/en/case-studies/portfolio',
    siteName: 'Samuel Santiesteban',
    locale: 'en_US',
    type: 'article',
    alternateLocale: ['es_ES'],
    images: getOgImages('en')
  },
  twitter: { card: 'summary_large_image', title, description }
}

export default async function EnglishPortfolioCaseStudyPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale !== 'en') notFound()
  return <CaseStudyPage locale="en" />
}
