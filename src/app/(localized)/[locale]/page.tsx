import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

import { PortfolioPage } from '@/components/portfolio/PortfolioPage'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (locale === 'es') {
    const title = 'Samuel Santiesteban | Desarrollo frontend'
    const description =
      'Desarrollo frontend de aplicaciones y comercio electrónico con React, Next.js y TypeScript.'

    return {
      title,
      description,
      alternates: {
        canonical: '/es',
        languages: { es: '/es', en: '/en', 'x-default': '/es' }
      },
      openGraph: {
        title,
        description,
        url: '/es',
        siteName: 'Samuel Santiesteban',
        locale: 'es_ES',
        type: 'website',
        alternateLocale: ['en_US']
      },
      twitter: { card: 'summary', title, description }
    }
  }

  const title = 'Samuel Santiesteban | Frontend development'
  const description =
    'Frontend development for web applications and e-commerce with React, Next.js, and TypeScript.'

  return {
    title,
    description,
    alternates: {
      canonical: '/en',
      languages: { es: '/es', en: '/en', 'x-default': '/es' }
    },
    openGraph: {
      title,
      description,
      url: '/en',
      siteName: 'Samuel Santiesteban',
      locale: 'en_US',
      type: 'website',
      alternateLocale: ['es_ES']
    },
    twitter: { card: 'summary', title, description }
  }
}

export default async function LocalizedPortfolioPage({ params }: PageProps) {
  const { locale } = await params
  if (locale !== 'es' && locale !== 'en') {
    notFound()
  }

  return <PortfolioPage locale={locale} />
}
