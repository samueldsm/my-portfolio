import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Samuel Santiesteban',
  description:
    'Samuel Santiesteban builds web applications and e-commerce experiences with React, Next.js, and TypeScript.',
  icons: { icon: '/favicon.ico' }
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.className} bg-[#08111f] text-slate-100`}>{children}</body></html>
}
