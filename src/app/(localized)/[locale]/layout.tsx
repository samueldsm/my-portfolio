import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Inter } from 'next/font/google'
import '../../globals.css'

const inter = Inter({ subsets: ['latin'] })

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }]
}

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'samuelsantiesteban.vercel.app'}`),
  title: { default: 'Samuel Santiesteban', template: '%s - Samuel Santiesteban' },
  description:
    'Samuel Santiesteban builds web applications and e-commerce experiences with React, Next.js, and TypeScript.',
  icons: { icon: '/favicon.ico' },
  verification: { google: 'VJBXWqLdya10uL9xRTVbAuPNYQ9G0sFo11HwSeF4zr4' }
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default async function LocalizedLayout({
  children,
  params
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params
  if (locale !== 'es' && locale !== 'en') notFound()

  return <html lang={locale}><body className={`${inter.className} bg-[#08111f] text-slate-100`}>{children}</body></html>
}
