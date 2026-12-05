import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'ConnectCard — Une carte. Mille connexions.',
  description: 'La carte NFC pensée pour votre profil professionnel, votre entreprise ou votre campus. Connectez-vous en un simple geste.',
}

export const viewport: Viewport = {
  themeColor: '#f2f0e7',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} font-sans`}>{children}</body></html>
}
