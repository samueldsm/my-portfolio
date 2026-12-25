import { ImageResponse } from 'next/og'

import { ogImageSize } from '@/utils/ogImage'

const copy = {
  es: {
    eyebrow: 'Software Engineer | Fullstack & Frontend Specialist',
    title: 'Aplicaciones web y comercio electrónico'
  },
  en: {
    eyebrow: 'Software Engineer | Fullstack & Frontend Specialist',
    title: 'Web applications and e-commerce'
  }
} as const

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }]
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const content = locale === 'es' ? copy.es : copy.en

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#08111f',
          color: '#ffffff'
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#7dd3fc' }}>{content.eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 88, letterSpacing: -2 }}>Samuel Santiesteban</div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 44, color: '#cbd5e1' }}>{content.title}</div>
        </div>
        <div style={{ display: 'flex', borderTop: '2px solid #334155', paddingTop: 32, fontSize: 32, color: '#7dd3fc' }}>
          React · Next.js · TypeScript
        </div>
      </div>
    ),
    ogImageSize
  )
}
